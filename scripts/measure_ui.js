/**
 * 零依赖浏览器端运行时 UI 量测脚本（线索生成器，非绝对判决）。
 *
 * 用法 1（Chrome DevTools Console / Chrome DevTools MCP evaluate_script）：
 *   直接粘贴执行，调用 `window.__measureUI()` 或使用默认返回值。
 * 用法 2（Playwright）：
 *   const report = await page.evaluate(fs.readFileSync('measure_ui.js', 'utf8'));
 *
 * 参数均为可按项目调整的参考阈值（通过 options 覆盖）：
 *   - normalContrast: 正文对比度参考基准（默认 WCAG AA 4.5）
 *   - largeContrast:  大字对比度参考基准（默认 WCAG AA 3.0）
 *   - rowHeightDiff:  同行控件高度差提醒阈值 px（默认 1.5）
 *   - maxItems:       每类最多输出的样例条数（默认 15）
 */
(function measureUI(options = {}) {
  const cfg = {
    normalContrast: options.normalContrast ?? 4.5,
    largeContrast: options.largeContrast ?? 3.0,
    rowHeightDiff: options.rowHeightDiff ?? 1.5,
    maxItems: options.maxItems ?? 15,
  };

  function describeEl(el) {
    if (!el || el.nodeType !== 1) return '';
    const tag = el.tagName.toLowerCase();
    const id = el.id ? `#${el.id}` : '';
    const cls = typeof el.className === 'string'
      ? el.className.trim().split(/\s+/).filter(Boolean).slice(0, 2).map(c => `.${c}`).join('')
      : '';
    const txt = (el.innerText || el.getAttribute('aria-label') || '').trim().replace(/\s+/g, ' ').slice(0, 24);
    return `${tag}${id}${cls}${txt ? ` ("${txt}")` : ''}`;
  }

  function isVisible(el) {
    const style = window.getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) === 0) return false;
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  }

  // --- 1. 透明背景合成 + WCAG 相对亮度对比度 ---
  function parseColor(str) {
    if (!str || str === 'transparent') return [0, 0, 0, 0];
    const m = str.match(/rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+%?))?\s*\)/);
    if (!m) return null;
    let a = 1;
    if (m[4] !== undefined) a = m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    return [Number(m[1]), Number(m[2]), Number(m[3]), Number.isFinite(a) ? a : 1];
  }

  function blend(top, bottom) {
    const aOut = top[3] + bottom[3] * (1 - top[3]);
    if (aOut === 0) return [255, 255, 255, 1];
    return [
      Math.round((top[0] * top[3] + bottom[0] * bottom[3] * (1 - top[3])) / aOut),
      Math.round((top[1] * top[3] + bottom[1] * bottom[3] * (1 - top[3])) / aOut),
      Math.round((top[2] * top[3] + bottom[2] * bottom[3] * (1 - top[3])) / aOut),
      aOut,
    ];
  }

  function effectiveBg(el) {
    const stack = [];
    let cur = el;
    while (cur && cur.nodeType === 1) {
      const parsed = parseColor(window.getComputedStyle(cur).backgroundColor);
      if (parsed && parsed[3] > 0) stack.push(parsed);
      if (parsed && parsed[3] >= 0.999) break;
      cur = cur.parentElement;
    }
    let acc = [255, 255, 255, 1];
    for (let i = stack.length - 1; i >= 0; i--) acc = blend(stack[i], acc);
    return acc;
  }

  function luminance([r, g, b]) {
    const lin = v => {
      const c = v / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
  }

  function contrastRatio(c1, c2) {
    const l1 = luminance(c1);
    const l2 = luminance(c2);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  const contrastIssues = [];
  const textCandidates = document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,span,a,button,label,li,td,th');
  for (const el of textCandidates) {
    if (contrastIssues.length >= cfg.maxItems) break;
    if (!isVisible(el)) continue;
    const directText = Array.from(el.childNodes)
      .filter(n => n.nodeType === 3)
      .map(n => n.textContent.trim())
      .join('');
    if (!directText) continue;
    const st = window.getComputedStyle(el);
    const fgRaw = parseColor(st.color);
    if (!fgRaw) continue;
    const bg = effectiveBg(el);
    const fg = fgRaw[3] < 1 ? blend(fgRaw, bg) : fgRaw;
    const ratio = contrastRatio(fg, bg);
    const fs = parseFloat(st.fontSize) || 14;
    const fw = parseInt(st.fontWeight, 10) || (st.fontWeight === 'bold' ? 700 : 400);
    const isLarge = fs >= 24 || (fs >= 18.66 && fw >= 700);
    const target = isLarge ? cfg.largeContrast : cfg.normalContrast;
    if (ratio < target) {
      contrastIssues.push({
        target: describeEl(el),
        ratio: Number(ratio.toFixed(2)),
        reference: target,
        fontSize: `${fs}px`,
        fg: `rgb(${fg[0]},${fg[1]},${fg[2]})`,
        bg: `rgb(${bg[0]},${bg[1]},${bg[2]})`,
      });
    }
  }

  // --- 2. 横向溢出检测 ---
  const doc = document.documentElement;
  const horizontalOverflow = {
    hasOverflow: doc.scrollWidth > doc.clientWidth + 1,
    scrollWidth: doc.scrollWidth,
    clientWidth: doc.clientWidth,
    offenders: [],
  };
  if (horizontalOverflow.hasOverflow) {
    for (const el of document.querySelectorAll('*')) {
      if (horizontalOverflow.offenders.length >= 5) break;
      if (!isVisible(el)) continue;
      const r = el.getBoundingClientRect();
      if (r.right > window.innerWidth + 1) {
        horizontalOverflow.offenders.push({
          target: describeEl(el),
          right: Math.round(r.right),
          viewportWidth: window.innerWidth,
        });
      }
    }
  }

  // --- 3. 同行控件高度偏差检测 ---
  const rowHeightMismatches = [];
  const controlSelector = 'button,input,select,[role="tab"],[role="combobox"]';
  for (const container of document.querySelectorAll('div,header,nav,section,form')) {
    if (rowHeightMismatches.length >= cfg.maxItems) break;
    const st = window.getComputedStyle(container);
    if (st.display !== 'flex' && st.display !== 'inline-flex') continue;
    if (st.flexDirection.startsWith('column')) continue;
    const controls = Array.from(container.children).filter(
      c => c.matches(controlSelector) && isVisible(c),
    );
    if (controls.length < 2) continue;
    const boxes = controls.map(c => ({ el: c, r: c.getBoundingClientRect() }));
    // 仅比较处于同一视觉行的控件（中心 Y 差 <= 8px）
    const baseY = boxes[0].r.top + boxes[0].r.height / 2;
    const sameRow = boxes.filter(b => Math.abs(b.r.top + b.r.height / 2 - baseY) <= 8);
    if (sameRow.length < 2) continue;
    const heights = sameRow.map(b => b.r.height);
    const diff = Math.max(...heights) - Math.min(...heights);
    if (diff > cfg.rowHeightDiff) {
      rowHeightMismatches.push({
        container: describeEl(container),
        diffPx: Number(diff.toFixed(1)),
        items: sameRow.map(b => ({ target: describeEl(b.el), heightPx: Number(b.r.height.toFixed(1)) })),
      });
    }
  }

  // --- 4. 当前焦点可见性与遮挡检查（WCAG 2.2） ---
  let activeFocus = null;
  const focused = document.activeElement;
  if (focused && focused !== document.body && focused !== document.documentElement && isVisible(focused)) {
    const st = window.getComputedStyle(focused);
    const r = focused.getBoundingClientRect();
    const hasRing =
      (parseFloat(st.outlineWidth) > 0 && st.outlineStyle !== 'none') ||
      (st.boxShadow && st.boxShadow !== 'none');
    const topEl = document.elementFromPoint(
      Math.min(window.innerWidth - 1, Math.max(0, r.left + r.width / 2)),
      Math.min(window.innerHeight - 1, Math.max(0, r.top + r.height / 2)),
    );
    const obscured = Boolean(topEl && topEl !== focused && !focused.contains(topEl) && !topEl.contains(focused));
    activeFocus = {
      target: describeEl(focused),
      hasVisibleIndicator: hasRing,
      possiblyObscuredBy: obscured ? describeEl(topEl) : null,
    };
  }

  const report = {
    viewport: { width: window.innerWidth, height: window.innerHeight },
    referenceThresholds: cfg,
    horizontalOverflow,
    contrastIssues,
    rowHeightMismatches,
    activeFocus,
    note: '输出为运行时参考线索（非绝对判决）；涉及渐进背景图或伪元素时请结合人工目视确认。',
  };

  if (typeof window !== 'undefined') window.__measureUI = measureUI;
  return report;
})();

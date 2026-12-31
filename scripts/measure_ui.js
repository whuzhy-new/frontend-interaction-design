/**
 * 零依赖浏览器端运行时 UI 量测脚本（线索生成器，非绝对判决）。
 *
 * 用法 1（Chrome DevTools Console / Chrome DevTools MCP evaluate_script）：
 *   直接粘贴执行，调用 `window.__measureUI()` 或使用默认返回值。
 * 用法 2（Playwright）：
 *   const report = await page.evaluate(fs.readFileSync('measure_ui.js', 'utf8'));
 *   await page.keyboard.press('Tab');
 *   const afterTab = await page.evaluate(() => window.__measureUI());
 *
 * activeFocus 与 dialogActions 共用 visibility（full/partial/none，仅指几何交集）、
 * clippedBy 和 hitTest（命中数/采样数）。hasVisibleIndicator 是焦点可见性线索。
 * 本次只测当前文档。复杂变换、跨框架内容和自绘焦点还需在真实画面上检查。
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

  // --- 4. 焦点与弹窗操作。仅读取当前画面，不移动焦点，也不代替用户滚动。 ---
  // 祖先与资源只记录元素标识，避免把整段表单内容或带签名的地址写入报告。
  function label(el) {
    return el.tagName.toLowerCase() + (el.id ? '#' + el.id : '');
  }

  function inspectControl(el) {
    const rect = el.getBoundingClientRect();
    let { left, right, top, bottom } = rect;
    const clippedBy = [];
    function intersect(box, x, y, source) {
      if ((x && (left < box.left || right > box.right)) ||
          (y && (top < box.top || bottom > box.bottom))) {
        clippedBy.push(source);
      }
      if (x) {
        left = Math.max(left, box.left);
        right = Math.min(right, box.right);
      }
      if (y) {
        top = Math.max(top, box.top);
        bottom = Math.min(bottom, box.bottom);
      }
    }

    const vv = window.visualViewport;
    const x = vv?.offsetLeft ?? 0, y = vv?.offsetTop ?? 0;
    intersect({
      left: x, top: y, right: x + (vv?.width ?? doc.clientWidth),
      bottom: y + (vv?.height ?? doc.clientHeight),
    }, true, true, { target: 'viewport' });

    // 原生模态框处于顶层。绝对定位元素可能越过中间的滚动容器。
    let skipTo = null;
    for (let node = el; node; node = node.parentElement) {
      if (skipTo && node !== skipTo) continue;
      skipTo = null;
      const style = getComputedStyle(node);
      if (node !== el && node !== doc && style.display !== 'contents') {
        const clipX = style.overflowX !== 'visible';
        const clipY = style.overflowY !== 'visible';
        if (clipX || clipY) {
          const r = node.getBoundingClientRect();
          const sx = node.offsetWidth ? r.width / node.offsetWidth : 1;
          const sy = node.offsetHeight ? r.height / node.offsetHeight : 1;
          const l = r.left + node.clientLeft * sx, t = r.top + node.clientTop * sy;
          intersect({
            left: l, top: t, right: l + node.clientWidth * sx, bottom: t + node.clientHeight * sy,
          }, clipX, clipY, {
            target: label(node), overflowX: style.overflowX, overflowY: style.overflowY,
          });
        }
      }
      if (node.matches(':is(:modal, :popover-open)')) break;
      if (style.position === 'absolute' || style.position === 'fixed') {
        skipTo = node.offsetParent;
        if (!skipTo) break;
      }
    }

    // 矩形相交和指针命中分别报告。抽样未命中不等同于完全不可操作。
    const width = Math.max(0, right - left), height = Math.max(0, bottom - top);
    const visibility = !width || !height ? 'none' : clippedBy.length ? 'partial' : 'full';
    let hits = 0, samples = 0, blocker = null;
    if (visibility !== 'none') {
      for (const [u, v] of [[.5, .5], [.2, .2], [.8, .2], [.2, .8], [.8, .8]]) {
        const target = document.elementFromPoint(left + width * u, top + height * v);
        samples++;
        if (target && el.contains(target)) hits++;
        else if (target && !blocker) blocker = label(target);
      }
    }
    return {
      target: describeEl(el), visibility, clippedBy,
      hitTest: { hits, samples },
      possiblyObscuredBy: blocker ?? (visibility === 'none' ? clippedBy.at(-1)?.target ?? null : null),
    };
  }

  let activeFocus = null;
  const focused = document.activeElement;
  if (focused && focused !== document.body && focused !== doc) {
    const st = getComputedStyle(focused);
    const hasIndicatorStyle = (parseFloat(st.outlineWidth) > 0 && st.outlineStyle !== 'none') ||
      st.boxShadow !== 'none';
    const info = inspectControl(focused);
    activeFocus = {
      ...info, hasIndicatorStyle,
      hasVisibleIndicator: hasIndicatorStyle && isVisible(focused) && info.hitTest.hits > 0,
    };
  }

  const dialogActions = [];
  const dialogs = 'dialog[open],[role="dialog"],[role="alertdialog"],[aria-modal="true"]';
  const buttons = 'button,[role="button"],input[type="submit"],input[type="button"],input[type="image"]';
  for (const dialog of document.querySelectorAll(dialogs)) {
    if (dialogActions.length >= cfg.maxItems) break;
    if (!isVisible(dialog) || dialog.closest('[hidden],[aria-hidden="true"],[inert]')) continue;
    // 日期选择器等弹窗可能含有大量辅助按钮。优先保留表单提交项的量测。
    const actions = Array.from(dialog.querySelectorAll(buttons));
    const isSubmit = el => el.form && (el.type === 'submit' || el.type === 'image');
    const ordered = actions.length > cfg.maxItems - dialogActions.length
      ? actions.filter(isSubmit).concat(actions.filter(el => !isSubmit(el))) : actions;
    for (const el of ordered) {
      if (dialogActions.length >= cfg.maxItems) break;
      if (el.closest(dialogs) !== dialog || !isVisible(el) || el.matches(':disabled') ||
          el.closest('[hidden],[aria-disabled="true"],[aria-hidden="true"],[inert]')) continue;
      dialogActions.push({ dialog: label(dialog), ...inspectControl(el) });
    }
  }

  // --- 5. 已结束加载但没有可用图像的 img。未发起请求的懒加载图片不计。 ---
  const imageIssues = [];
  for (const img of document.images) {
    if (imageIssues.length >= cfg.maxItems) break;
    if (img.complete && !img.naturalWidth && (img.currentSrc || img.getAttribute('src')?.trim())) {
      imageIssues.push({ target: label(img), reason: 'no-intrinsic-width' });
    }
  }

  const report = {
    viewport: { width: window.innerWidth, height: window.innerHeight },
    referenceThresholds: cfg,
    horizontalOverflow,
    contrastIssues,
    rowHeightMismatches,
    activeFocus,
    dialogActions,
    imageIssues,
    note: '仅记录当前画面。裁切、命中、焦点样式和图片异常均需实际复核，复杂变换、渐变和伪元素可能影响判断。',
  };

  if (typeof window !== 'undefined') window.__measureUI = measureUI;
  return report;
})();

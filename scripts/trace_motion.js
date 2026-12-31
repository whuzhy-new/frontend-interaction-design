/**
 * 在测试页采样少量组件的实际变化。返回函数表达式，不修改应用，也不自动触发操作。
 *
 * Playwright 示例（选择器和等待条件根据项目替换）
 *   const start = await page.evaluateHandle(fs.readFileSync('scripts/trace_motion.js', 'utf8'));
 *   const run = await start.evaluateHandle((fn, targets) => fn(targets),
 *     {title: '#toggle', panel: '#details', next: '#next-row'});
 *   await page.locator('#toggle').click();
 *   // 观察到目标状态且过渡结束后读取数据
 *   const result = await run.evaluate(probe => probe.stop());
 *   await run.dispose();
 *   await start.dispose();
 *
 * 浏览器控制台也可以将下方函数赋给局部变量并手动调用。
 * 每个选择器取第一个匹配项。仅记录几何、样式和焦点，不收集文本与输入值。
 * 无匹配项记为 null。采样不能直接判断是否应有动效，也不代表所有帧都已渲染。
 */
(function traceMotion(targets, maxMs = 3000) {
  if (!Number.isFinite(maxMs) || maxMs <= 0) throw new TypeError('采样时长须为正数');
  const items = Object.entries(targets);
  if (!items.length) throw new TypeError('请指定要跟踪的元素');
  for (const [, selector] of items) {
    if (typeof selector !== 'string') throw new TypeError('请使用 CSS 选择器');
    document.querySelector(selector); // 在开始采样前检查语法
  }

  const frames = [];
  const nodes = new WeakMap();
  let nextId = 0;
  let request, timeout, reason;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const start = performance.now();

  function read(selector) {
    const el = document.querySelector(selector);
    if (!el) return null;
    if (!nodes.has(el)) nodes.set(el, ++nextId);
    const rect = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return {
      node: nodes.get(el), focusWithin: el.matches(':focus-within'),
      x: rect.x, y: rect.y, width: rect.width, height: rect.height,
      display: s.display, visibility: s.visibility, opacity: Number(s.opacity),
      transform: s.transform, translate: s.translate, scale: s.scale, rotate: s.rotate,
      color: s.color, background: s.backgroundColor, strokeDashoffset: s.strokeDashoffset
    };
  }

  function sample() {
    frames.push({
      ms: performance.now() - start, reducedMotion: preference.matches,
      elements: Object.fromEntries(items.map(([name, selector]) => [name, read(selector)]))
    });
  }

  function finish(endReason) {
    if (reason) return;
    reason = endReason;
    clearTimeout(timeout);
    cancelAnimationFrame(request);
    sample();
  }

  function tick() {
    if (performance.now() - start >= maxMs) return finish('timeout');
    sample();
    request = requestAnimationFrame(tick);
  }

  sample();
  request = requestAnimationFrame(tick);
  timeout = setTimeout(() => finish('timeout'), maxMs);
  return {
    stop() {
      finish('stopped');
      return {reason, frames};
    }
  };
})

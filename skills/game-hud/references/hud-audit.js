// HUD audit. Mark every separate thing the eye has to visit with data-hud="score", data-hud="timer"
// and so on, then run this in the page at the busiest moment, once per screen size.
// Add data-hud-world to labels attached to things in the scene, so they may cross the middle.
// Add data-hud-fill to the moving part of a gauge, so it does not count as a nested box.
// It reads the DOM only. HUD drawn on a canvas has to log its own rectangles.
(() => {
  const W = innerWidth, H = innerHeight, STEP = 4;
  const visible = e => e.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const items = [...document.querySelectorAll('[data-hud]')].filter(visible)
    .map(e => ({ e, name: e.dataset.hud, world: 'hudWorld' in e.dataset, r: e.getBoundingClientRect() }))
    .filter(({ r }) => r.width > 0 && r.height > 0 && r.right > 0 && r.bottom > 0 && r.left < W && r.top < H);

  const overlaps = [];
  items.forEach((a, i) => items.slice(i + 1).forEach(b => {
    if (a.e.contains(b.e) || b.e.contains(a.e)) return;
    const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
    const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
    if (w > 1 && h > 1) overlaps.push(`${a.name} x ${b.name}`);
  }));

  // Share of the screen, and of its middle third by width and height, under any marked rectangle.
  const hit = (list, x, y) => list.some(({ r }) => x >= r.left && x < r.right && y >= r.top && y < r.bottom);
  const overlay = items.filter(i => !i.world);
  let on = 0, all = 0, midOn = 0, midAll = 0;
  for (let x = STEP / 2; x < W; x += STEP) for (let y = STEP / 2; y < H; y += STEP) {
    const h = hit(items, x, y), mid = Math.abs(x - W / 2) < W / 6 && Math.abs(y - H / 2) < H / 6;
    all++; on += h; midAll += mid; midOn += mid && hit(overlay, x, y);
  }

  // How many painted boxes sit inside each other. Does not see ::before and ::after.
  const clear = c => c === 'transparent' || /^rgba\(.*,\s*0\)$|\/\s*0\)$/.test(c);
  const paints = e => {
    const s = getComputedStyle(e);
    return !clear(s.backgroundColor) || s.backgroundImage !== 'none' || s.boxShadow !== 'none' ||
      (s.backdropFilter || 'none') !== 'none' ||
      ['Top', 'Right', 'Bottom', 'Left'].some(d => parseFloat(s[`border${d}Width`]) > 0 && !clear(s[`border${d}Color`]));
  };
  const depth = e => (e instanceof HTMLElement && visible(e) && !('hudFill' in e.dataset) && paints(e) ? 1 : 0) + Math.max(0, ...[...e.children].map(depth));

  const pct = (a, b) => `${(100 * a / b).toFixed(1)}%`;
  return {
    screen: `${W}x${H}`,
    count: items.length,
    names: items.map(i => i.name),
    covered: pct(on, all),
    middleCovered: pct(midOn, midAll),
    overlaps,
    offScreen: items.filter(({ r }) => r.left < 0 || r.top < 0 || r.right > W || r.bottom > H).map(i => i.name),
    nestedBoxes: Object.fromEntries(items.map(i => [i.name, depth(i.e)]).filter(([, d]) => d > 1)),
  };
})();

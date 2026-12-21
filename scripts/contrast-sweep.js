/*
 * Contrast sweep (WCAG AA): measures every visible text on a page against its real background.
 *
 * How to use (dev server running, signed in if the page needs it):
 *   1. Open http://localhost:4500 in Chrome and open DevTools > Console.
 *   2. Paste this whole file and press Enter.
 *   3. Run:  await SWEEP('/product-page')       // any page of the app
 *      The result lists each failing colour pair: its ratio, the ratio needed
 *      (4.5:1 for normal text, 3:1 for large text) and up to 3 example elements.
 *   4. Switch light / dark mode on the page and run it again.
 *
 * Limits: it cannot see pictures, so text on a photo (the home hero) is reported
 * as a false alarm and must be checked by eye. Disabled controls are skipped (no rule for them).
 */
window.SWEEP = async (url, wait = 3500) => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  document.getElementById('sweepFrame')?.remove();
  const frame = document.createElement('iframe');
  frame.id = 'sweepFrame';
  frame.style.cssText = 'position:fixed;inset:0;width:1400px;height:900px;border:0;z-index:99999';
  frame.src = url;
  document.body.appendChild(frame);
  await new Promise((r) => (frame.onload = r));
  await sleep(wait);
  const doc = frame.contentDocument;
  const win = frame.contentWindow;

  // "rgb(1, 2, 3)", "rgba(...)" or "color(srgb 0.1 0.2 0.3 / 0.5)" -> [r,g,b,a] in 0..255 / 0..1
  const parse = (text) => {
    let m = text.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
    if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
    m = text.match(/color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/);
    if (m) return [m[1] * 255, m[2] * 255, m[3] * 255, m[4] === undefined ? 1 : +m[4]];
    return null;
  };
  const blend = (top, bottom) => {
    const a = top[3];
    return [0, 1, 2].map((i) => top[i] * a + bottom[i] * (1 - a)).concat(1);
  };
  const lum = (c) => {
    const [r, g, b] = c.slice(0, 3).map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a, b) => {
    const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
    return (x + 0.05) / (y + 0.05);
  };
  const hex = (c) => '#' + c.slice(0, 3).map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');

  // The colour behind an element: its own and its parents' backgrounds, mixed from the page up
  const backgroundOf = (el) => {
    const layers = [];
    let imageBehind = false;
    for (let node = el; node && node.nodeType === 1; node = node.parentElement) {
      const style = win.getComputedStyle(node);
      if (style.backgroundImage !== 'none' && !style.backgroundImage.startsWith('url("data:image/svg')) imageBehind = true;
      const color = parse(style.backgroundColor);
      if (color && color[3] > 0) {
        layers.push(color);
        if (color[3] >= 1) break;
      }
    }
    let result = [255, 255, 255, 1];
    for (let i = layers.length - 1; i >= 0; i--) result = blend(layers[i], result);
    return { color: result, imageBehind };
  };

  const fails = new Map();
  let checked = 0;
  for (const el of doc.body.querySelectorAll('*')) {
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!ownText) continue;
    const style = win.getComputedStyle(el);
    if (style.visibility === 'hidden' || style.display === 'none' || +style.opacity === 0) continue;
    const box = el.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) continue;
    if (el.closest('.visually-hidden, [aria-hidden="true"], .skip-link, option, script, style')) continue;
    if (el.closest('button:disabled, input:disabled, [aria-disabled="true"]')) continue; // disabled: no rule
    const fg = parse(style.color);
    if (!fg) continue;
    const bg = backgroundOf(el);
    const text = blend(fg, bg.color);
    const value = ratio(text, bg.color);
    const size = parseFloat(style.fontSize);
    const bold = +style.fontWeight >= 700;
    const large = size >= 24 || (bold && size >= 18.66);
    const need = large ? 3 : 4.5;
    checked++;
    if (value + 0.005 < need) {
      const key = `${hex(text)} on ${hex(bg.color)}`;
      const item = fails.get(key) ?? {
        pair: key, ratio: +value.toFixed(2), need, image: bg.imageBehind, count: 0, examples: [],
      };
      item.count++;
      if (item.examples.length < 3) {
        const cls = typeof el.className === 'string' ? el.className.split(' ')[0] : '';
        item.examples.push(`${el.tagName.toLowerCase()}${cls ? '.' + cls : ''} "${el.textContent.trim().slice(0, 30)}"`);
      }
      fails.set(key, item);
    }
  }
  return { url, theme: doc.documentElement.getAttribute('data-theme') ?? 'light', checked, fails: [...fails.values()] };
};
'sweep ready';

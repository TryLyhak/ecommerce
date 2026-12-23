// Checks the colour pairs of the design (styles.css tokens and the "ui-" classes in ui.css)
// in light AND dark mode, in a real browser. WCAG AA: text needs 4.5:1; big text (24px and up),
// field borders, focus rings and icons need 3:1. If a token changes and a pair drops below its
// limit, this test fails and names the pair.

type Rgb = [number, number, number];

/** Reads a colour the browser computed: "rgb(1, 2, 3)", "rgba(...)" or "color(srgb 0.1 0.2 0.3)" */
function parseColour(value: string): Rgb & { alpha?: number } {
  const srgb = value.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)/);
  if (srgb) {
    const out = [+srgb[1] * 255, +srgb[2] * 255, +srgb[3] * 255] as Rgb & { alpha?: number };
    out.alpha = srgb[4] === undefined ? 1 : +srgb[4];
    return out;
  }
  const parts = value.match(/[\d.]+/g)!.map(Number);
  const out = [parts[0], parts[1], parts[2]] as Rgb & { alpha?: number };
  out.alpha = parts[3] ?? 1;
  return out;
}

function luminance([r, g, b]: Rgb): number {
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function ratio(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** The colour a token gives, as the browser computes it */
function tokenColour(token: string): Rgb {
  const probe = document.createElement('span');
  probe.style.color = `var(${token})`;
  document.body.appendChild(probe);
  const value = getComputedStyle(probe).color;
  probe.remove();
  return parseColour(value);
}

/** The first background behind an element that is not see-through */
function backgroundBehind(element: Element | null): Rgb {
  while (element) {
    const colour = parseColour(getComputedStyle(element).backgroundColor);
    if ((colour.alpha ?? 1) > 0.5) {
      return colour;
    }
    element = element.parentElement;
  }
  return tokenColour('--color-page');
}

const TEXT = 4.5;
const NON_TEXT = 3;

// [foreground token, background token, minimum]
const TOKEN_PAIRS: [string, string, number][] = [
  ['--ink', '--color-page', TEXT],
  ['--ink', '--surface', TEXT],
  ['--ink', '--surface-2', TEXT],
  ['--ink', '--warm', TEXT],
  ['--muted', '--color-page', TEXT],
  ['--muted', '--surface', TEXT],
  ['--muted', '--surface-2', TEXT],
  ['--muted', '--warm', TEXT],
  ['--muted', '--tile-grey', TEXT],
  ['--muted', '--circle', TEXT],
  ['--on-media', '--media-bg', TEXT],
  ['--on-accent', '--accent', TEXT],
  ['--on-accent', '--accent-dark', TEXT],
  ['--on-ink', '--ink', TEXT],
  ['--terra', '--color-page', TEXT],
  ['--terra', '--surface', TEXT],
  ['--terra', '--warm', TEXT],
  ['--terra', '--warm-soft', TEXT],
  ['--terra-display', '--warm', NON_TEXT], // big text only
  ['--terra-display', '--color-page', NON_TEXT],
  ['--on-sale', '--sale', TEXT],
  ['--dark-tile-kicker', '--dark-tile', TEXT],
  ['--on-inverse', '--dark-tile', TEXT],
  ['--on-inverse', '--inverse-bg', TEXT],
  ['--inverse-muted', '--inverse-bg', TEXT],
  ['--inverse-accent', '--inverse-bg', TEXT],
  ['--success-text', '--success-bg', TEXT],
  ['--warning-text', '--warning-bg', TEXT],
  ['--danger-text', '--danger-bg', TEXT],
  ['--danger-text', '--surface', TEXT],
  ['--info-text', '--info-bg', TEXT],
  ['--neutral-text', '--neutral-bg', TEXT],
  ['--on-danger', '--color-danger', TEXT],
  ['--ink', '--accent-soft', TEXT],
  ['--line-strong', '--color-page', NON_TEXT],
  ['--line-strong', '--surface', NON_TEXT],
  ['--line-strong', '--surface-2', NON_TEXT],
  ['--star', '--surface', NON_TEXT],
  ['--heart', '--surface', NON_TEXT],
];

// A small page of every "ui-" piece that shows text
const SHOWCASE = `
  <button class="ui-btn">Main</button>
  <button class="ui-btn ui-btn--secondary">Second</button>
  <button class="ui-btn ui-btn--quiet">Quiet</button>
  <button class="ui-btn ui-btn--danger">Delete</button>
  <button class="ui-square-btn" aria-label="Search"><i class="bi bi-search"></i></button>
  <button class="ui-square-btn ui-square-btn--outline" aria-label="Add to cart"><i class="bi bi-cart"></i></button>
  <span class="ui-badge">Sold out</span><span class="ui-badge ui-badge--sale">-20%</span>
  <span class="ui-badge ui-badge--low">Low stock</span>
  <span class="ui-status ui-status--success">Delivered</span><span class="ui-status ui-status--warning">Pending</span>
  <span class="ui-status ui-status--danger">Cancelled</span><span class="ui-status ui-status--info">Shipped</span>
  <button class="ui-tag">Shoes</button>
  <div class="ui-field"><label>Name</label><input value="Dara"><p class="ui-field-hint">Hint</p><p class="ui-field-error">Error</p></div>
  <div class="ui-card"><p>Card text</p><span class="ui-terra">Deal</span></div>
  <article class="ui-pcard"><div class="ui-pcard-media"><button class="ui-circle-btn" aria-label="Save"><i class="bi bi-heart"></i></button></div>
    <div class="ui-pcard-body"><h3 class="ui-pcard-name">Linen shirt</h3><p class="ui-pcard-category">Fashion</p>
    <div class="ui-price-row"><span class="ui-price">$39.00</span><span class="ui-price-old">$49.00</span></div></div></article>
`;

describe('Design colours (tokens-contrast)', () => {
  const root = document.documentElement;
  let theme: string | null;
  let classes: string;

  beforeEach(() => {
    theme = root.getAttribute('data-theme');
    classes = root.className;
    root.classList.remove('admin-area');
  });

  afterEach(() => {
    theme === null ? root.removeAttribute('data-theme') : root.setAttribute('data-theme', theme);
    root.className = classes;
  });

  for (const mode of ['light', 'dark']) {
    it(`every token pair passes WCAG AA in ${mode} mode`, () => {
      root.setAttribute('data-theme', mode);
      const failures = TOKEN_PAIRS.map(([fg, bg, min]) => [fg, bg, min, ratio(tokenColour(fg), tokenColour(bg))] as const)
        .filter(([, , min, r]) => r < min)
        .map(([fg, bg, min, r]) => `${fg} on ${bg}: ${r.toFixed(2)} (needs ${min})`);
      expect(failures).toEqual([]);
    });

    it(`every "ui-" piece has readable text and visible borders in ${mode} mode`, () => {
      root.setAttribute('data-theme', mode);
      const box = document.createElement('div');
      box.innerHTML = SHOWCASE;
      document.body.appendChild(box);

      const failures: string[] = [];
      for (const element of Array.from(box.querySelectorAll<HTMLElement>('*'))) {
        const own = Array.from(element.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && n.textContent!.trim());
        const isIcon = element.matches('i.bi');
        if (!own && !isIcon) {
          continue;
        }
        const style = getComputedStyle(element);
        const fg = parseColour(style.color);
        // Icons on the photo buttons sit on the white circle drawn by ::before
        const bg: Rgb = element.closest('.ui-circle-btn') ? [255, 255, 255] : backgroundBehind(element);
        const min = isIcon ? NON_TEXT : TEXT;
        const r = ratio(fg, bg);
        if (r < min) {
          failures.push(`${element.className || element.tagName} "${element.textContent!.trim()}": ${r.toFixed(2)}`);
        }
      }
      for (const field of Array.from(box.querySelectorAll<HTMLElement>('.ui-field input, .ui-square-btn--outline, .ui-tag'))) {
        const r = ratio(parseColour(getComputedStyle(field).borderTopColor), backgroundBehind(field.parentElement));
        if (r < NON_TEXT) {
          failures.push(`border of ${field.className || field.tagName}: ${r.toFixed(2)}`);
        }
      }
      box.remove();
      expect(failures).toEqual([]);
    });
  }

  it('the admin area uses the shop tokens (only the light page colour is the soft grey surface)', () => {
    root.setAttribute('data-theme', 'light');
    const shopAccent = tokenColour('--accent');
    const shopFont = getComputedStyle(root).getPropertyValue('--font-display');
    const surfaceSubtle = tokenColour('--color-surface-subtle');
    root.classList.add('admin-area');
    expect(tokenColour('--accent')).toEqual(shopAccent);
    expect(getComputedStyle(root).getPropertyValue('--font-display')).toBe(shopFont);
    expect(tokenColour('--color-page')).toEqual(surfaceSubtle);
    root.setAttribute('data-theme', 'dark');
    root.classList.remove('admin-area');
    const darkAccent = tokenColour('--accent');
    const darkPage = tokenColour('--color-page');
    root.classList.add('admin-area');
    expect(tokenColour('--accent')).toEqual(darkAccent);
    expect(tokenColour('--color-page')).toEqual(darkPage);
  });
});

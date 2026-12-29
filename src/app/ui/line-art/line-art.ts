import { Component, computed, input } from '@angular/core';

export type LineArtKind = 'phone' | 'laptop' | 'shirt' | 'ring' | 'lamp' | 'plane' | 'bear' | 'toy' | 'bottle' | 'ball' | 'bag';

// Which drawing fits a category: words in its slug or name (English), else the shopping bag
const KINDS: [LineArtKind, RegExp][] = [
  ['laptop', /laptop|computer|notebook/],
  ['phone', /phone|electronic|tech|gadget|audio|camera/],
  ['shirt', /fashion|cloth|shirt|dress|wear|shoe|apparel/],
  ['ring', /jewel|ring|necklace|watch|accessor/],
  ['lamp', /home|living|kitchen|furniture|decor|lamp/],
  ['plane', /plane/],
  ['bear', /anime|figure|plush|doll/],
  ['toy', /toy|game|kid|baby|\bcars?\b/], // the word "car", not "skincare"
  ['bottle', /beauty|cosmetic|skin|makeup|perfume|health/],
  ['ball', /sport|fitness|outdoor/],
];

export function lineArtKind(...words: (string | null | undefined)[]): LineArtKind {
  const text = words.filter(Boolean).join(' ').toLowerCase();
  return KINDS.find(([, pattern]) => pattern.test(text))?.[0] ?? 'bag';
}

// Simple line drawings (our own) for categories and products without a picture.
// Decorative only: hidden from screen readers. The colour comes from the text colour.
@Component({
  selector: 'app-line-art',
  template: `
    <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      @switch (kind()) {
        @case ('phone') { <rect x="22" y="10" width="20" height="44" rx="4" /><path d="M29 47h6" /> }
        @case ('laptop') { <rect x="14" y="16" width="36" height="24" rx="2" /><path d="M8 46h48l-4 4H12z" /> }
        @case ('shirt') { <path d="M24 12 12 20l5 9 5-3v26h20V26l5 3 5-9-12-8c-1 4-4 6-8 6s-7-2-8-6z" /> }
        @case ('ring') { <circle cx="32" cy="38" r="14" /><path d="m26 18 6-6 6 6-6 6z" /> }
        @case ('lamp') { <path d="M22 14h20l6 18H16z" /><path d="M32 32v18m-8 2h16" /> }
        @case ('plane') { <path d="M32 8c3 0 4 4 4 8v9l18 11v5l-18-5v11l6 5v4l-10-3-10 3v-4l6-5V36l-18 5v-5l18-11v-9c0-4 1-8 4-8z" /> }
        @case ('bear') { <circle cx="32" cy="35" r="17" /><path d="M17 27a7 7 0 1 1 8-9m14 0a7 7 0 1 1 8 9M26 32v1m12-1v1m-9 6h6l-3 3z" /> }
        @case ('toy') { <path d="M10 40v-8l8-10h22l10 10h4v8z" /><circle cx="20" cy="44" r="5" /><circle cx="44" cy="44" r="5" /> }
        @case ('bottle') { <rect x="22" y="24" width="20" height="30" rx="4" /><path d="M28 24v-8h8v8m-10-12h12" /> }
        @case ('ball') { <circle cx="32" cy="32" r="20" /><path d="M12 32h40M32 12c8 6 8 34 0 40m0-40c-8 6-8 34 0 40" /> }
        @default { <path d="M16 22h32l-3 30H19z" /><path d="M25 22v-4a7 7 0 0 1 14 0v4" /> }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
    }

    svg {
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.75;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `,
})
export class LineArt {
  /** Words that describe the thing (a category slug and name); the drawing is picked from them */
  readonly words = input<(string | null | undefined)[]>([]);
  readonly kind = computed(() => lineArtKind(...this.words()));
}

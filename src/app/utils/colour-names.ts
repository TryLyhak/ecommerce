// The shop stores colours as words ("Navy", "Light blue"), not as colour codes.
// This list turns a colour word into a swatch colour for the colour picker.
// It only changes how the little circle looks: the name from the shop is always shown too.
// Add a line here when the shop gets a new colour (lower-case English name -> hex code).
const COLOUR_HEX: Record<string, string> = {
  white: '#ffffff',
  'off white': '#f5f2ea',
  ivory: '#f6f1e3',
  cream: '#efe6d2',
  black: '#1b1b1f',
  grey: '#9097a3',
  gray: '#9097a3',
  'light grey': '#c9ced6',
  'light gray': '#c9ced6',
  charcoal: '#3a3f48',
  navy: '#1f2a4d',
  indigo: '#284684',
  blue: '#2f5fb3',
  'light blue': '#a9c4e8',
  'sky blue': '#8fc1e8',
  chambray: '#8aa3c9',
  denim: '#4a6a99',
  teal: '#1f6f73',
  green: '#2f7a4b',
  olive: '#6b6b3a',
  'sage': '#a3b29a',
  khaki: '#c3b08a',
  beige: '#ddcdb0',
  sand: '#d8c3a0',
  brown: '#6b4a32',
  tan: '#b58e63',
  red: '#b3322b',
  burgundy: '#6e1f2e',
  maroon: '#6b2232',
  pink: '#efb5c3',
  'dusty pink': '#d3a1a6',
  purple: '#5e3f8a',
  lavender: '#c6b8e3',
  yellow: '#e8c547',
  mustard: '#c99a2e',
  orange: '#d9772f',
  coral: '#e47f6b',
};

/** The swatch colour for a colour name, or null when the name is not in the list */
export function colourHex(name: string): string | null {
  return COLOUR_HEX[name.trim().toLowerCase().replace(/\s+/g, ' ')] ?? null;
}

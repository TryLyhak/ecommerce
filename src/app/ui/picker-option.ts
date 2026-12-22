// One choice in the size or colour picker
export interface PickerOption {
  /** What the page gets back when this is chosen, e.g. a variant value id */
  value: string;
  /** What the customer reads, e.g. "M" or "Navy" (already in the right language) */
  label: string;
  /** For colours: the English colour name, used to find the swatch colour (see colour-names.ts) */
  colourName?: string;
  /** Shown crossed out and cannot be chosen */
  soldOut?: boolean;
}

// English needs "1 item" but "2 items"; Khmer uses the same words for any number.
// So every counted text has two forms in the translation files:
//   "itemCount": { "one": "{{ count }} item", "other": "{{ count }} items" }
// In km.json both forms are the same Khmer text.
// pluralKey('orders.itemCount', 1) -> 'orders.itemCount.one'
// pluralKey('orders.itemCount', 3) -> 'orders.itemCount.other' (also 0, 1.5 and no number)
export function pluralKey(key: string, count: number | string | null | undefined): string {
  return `${key}.${Number(count) === 1 ? 'one' : 'other'}`;
}

import { LoyaltyTransaction } from '../models/loyalty.model';

// The note under a points row. The shop writes its own notes in English
// ("Earned on order SS-…"), so for those rows we show a translated text instead;
// the order number is already shown as a link next to it.
// A manual change ("adjusted") keeps the reason the staff member typed, as it is.
// Returns the translation key, or null when the row's own note should be shown.
export function loyaltyNoteKey(row: Pick<LoyaltyTransaction, 'type'>): string | null {
  return row.type === 'adjusted' ? null : `loyalty.note.${row.type}`;
}

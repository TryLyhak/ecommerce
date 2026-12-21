import en from '../../../public/i18n/en.json';
import { loyaltyNoteKey } from './loyalty-note';

describe('loyaltyNoteKey', () => {
  it("replaces the shop's own English notes with a translated text", () => {
    expect(loyaltyNoteKey({ type: 'earned' })).toBe('loyalty.note.earned');
    expect(loyaltyNoteKey({ type: 'redeemed' })).toBe('loyalty.note.redeemed');
    expect(loyaltyNoteKey({ type: 'refunded' })).toBe('loyalty.note.refunded');
    expect(loyaltyNoteKey({ type: 'reversed' })).toBe('loyalty.note.reversed');
    expect(en.loyalty.note.earned).toBe('Earned on this order');
  });

  it('keeps the reason staff typed for a manual change', () => {
    expect(loyaltyNoteKey({ type: 'adjusted' })).toBeNull();
  });
});

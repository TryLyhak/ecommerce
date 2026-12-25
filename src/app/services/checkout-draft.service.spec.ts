import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { AuthService } from './auth.service';
import { CheckoutDraft } from './checkout-draft.service';

describe('CheckoutDraft (the checkout choices kept during "Add address")', () => {
  const isLoggedIn = signal(true);
  const user = signal<{ id: number } | null>({ id: 1 });
  let draft: CheckoutDraft;

  beforeEach(() => {
    isLoggedIn.set(true);
    user.set({ id: 1 });
    TestBed.configureTestingModule({ providers: [{ provide: AuthService, useValue: { isLoggedIn, user } }] });
    draft = TestBed.inject(CheckoutDraft);
  });

  it('keeps the coupon, points and note, and forgets them when cleared (after the order)', () => {
    draft.save({ coupon: 'SAVE5', points: 100, note: 'Ring twice' });
    expect(draft.read()).toEqual({ coupon: 'SAVE5', points: 100, note: 'Ring twice' });

    draft.clear();
    expect(draft.read()).toBeNull();
  });

  it('keeps nothing when nothing was chosen', () => {
    draft.save({ coupon: null, points: null, note: '  ' });
    expect(draft.read()).toBeNull();
  });

  it('forgets everything on sign out (or when the session expires)', () => {
    draft.save({ coupon: 'SAVE5', points: null, note: '' });
    TestBed.tick(); // the effect sees the signed-in state first

    isLoggedIn.set(false);
    TestBed.tick();

    expect(draft.read()).toBeNull();
  });

  it('never keeps choices saved after sign out (the checkout closes after the session ends)', () => {
    TestBed.tick();
    isLoggedIn.set(false);
    user.set(null);
    TestBed.tick();

    // The checkout page is destroyed only now, and saves on its way out
    draft.save({ coupon: 'SAVE5', points: 100, note: 'Flat 3, phone 012...' });

    expect(draft.read()).toBeNull();
  });

  it('never gives one customer the choices of another', () => {
    draft.save({ coupon: 'SAVE5', points: null, note: 'Ring twice' });

    user.set({ id: 2 }); // someone else, without a sign-out in between that we saw
    expect(draft.read()).toBeNull();
  });
});

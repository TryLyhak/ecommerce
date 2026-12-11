import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClockService } from '../services/clock.service';
import { reloadWhenFlashSaleEnds } from './flash-sale-end';

// A clock we move by hand
const now = signal(Date.parse('2026-12-11T10:00:00Z'));

// A tiny page that shows one flash sale ending at 10:00:05
const endTimes = signal<(string | null)[]>(['2026-12-11T10:00:05Z', null]);
let reloads = 0;

@Component({ template: '' })
class FakePage {
  constructor() {
    reloadWhenFlashSaleEnds(() => endTimes(), () => reloads++);
  }
}

describe('reloadWhenFlashSaleEnds', () => {
  beforeEach(() => {
    now.set(Date.parse('2026-12-11T10:00:00Z'));
    endTimes.set(['2026-12-11T10:00:05Z', null]);
    reloads = 0;
    TestBed.configureTestingModule({
      providers: [{ provide: ClockService, useValue: { now: () => now() } }],
    });
  });

  let fixture: ComponentFixture<FakePage>;

  // Opens the fake page and lets its effect run once
  const open = () => {
    fixture = TestBed.createComponent(FakePage);
    fixture.detectChanges();
  };

  // Moves the clock forward, then lets Angular run the effect again
  const tick = (ms: number) => {
    now.update((time) => time + ms);
    fixture.detectChanges();
  };

  it('reloads once, when the sale ends', () => {
    open();
    expect(reloads).toBe(0); // 5 seconds left

    tick(4000);
    expect(reloads).toBe(0);

    tick(1000); // 10:00:05: the sale is over
    expect(reloads).toBe(1);

    tick(1000); // the old data is still on screen for a moment: no second reload
    expect(reloads).toBe(1);
  });

  it('reloads again for the next sale on the page', () => {
    endTimes.set(['2026-12-11T10:00:05Z', '2026-12-11T10:00:20Z']);
    open();

    tick(5000);
    expect(reloads).toBe(1);

    // The reload brought back only the second sale
    endTimes.set(['2026-12-11T10:00:20Z']);
    tick(15000);
    expect(reloads).toBe(2);
  });

  it('does nothing when the page shows no flash sale', () => {
    endTimes.set([null, null]);
    open();

    tick(60000);
    expect(reloads).toBe(0);
  });
});

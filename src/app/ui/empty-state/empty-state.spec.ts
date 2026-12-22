import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { EmptyState } from './empty-state';

@Component({
  imports: [EmptyState],
  template: `<app-empty-state icon="bi-bag" title="Your cart is empty" text="Find something you like.">
    <a class="ui-btn" href="/product-page">Browse products</a>
  </app-empty-state>`,
})
class Host {}

describe('EmptyState', () => {
  it('shows a hidden picture, a heading, the sentence and the button', () => {
    TestBed.configureTestingModule({ imports: [Host] });
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('.empty-picture')?.getAttribute('aria-hidden')).toBe('true');
    expect(element.querySelector('.empty-picture i')?.classList).toContain('bi-bag');
    expect(element.querySelector('h2')?.textContent?.trim()).toBe('Your cart is empty');
    expect(element.querySelector('.empty-text')?.textContent?.trim()).toBe('Find something you like.');
    expect(element.querySelector('.empty-actions a')?.textContent?.trim()).toBe('Browse products');
  });
});

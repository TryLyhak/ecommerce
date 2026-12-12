import { TestBed } from '@angular/core/testing';
import { Component, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { translocoTesting } from '../../testing/transloco-testing';
import { TranslatedTitleStrategy } from './translated-title.strategy';

// A page that shows its own data in the tab title, like the product page
@Component({ template: '' })
class DataPage {
  readonly name = signal<string | null>(null);

  constructor() {
    inject(TranslatedTitleStrategy).useDataTitle(() => {
      const name = this.name();
      return name ? (lang) => `${name} (${lang})` : null;
    });
  }
}

describe('TranslatedTitleStrategy page titles from data', () => {
  beforeEach(() => TestBed.configureTestingModule({ imports: [translocoTesting()] }));

  it('shows the page data once it has arrived, then forgets it when the page closes', () => {
    const title = TestBed.inject(Title);
    TestBed.inject(TranslatedTitleStrategy); // created before the page, like in the app
    const fixture = TestBed.createComponent(DataPage);
    fixture.detectChanges();

    // still loading: the normal title
    expect(title.getTitle()).toBe('Thoughtful finds for everyday living | Scott Shop');

    fixture.componentInstance.name.set('Wireless Earbuds');
    fixture.detectChanges();
    expect(title.getTitle()).toBe('Wireless Earbuds (en) | Scott Shop');

    fixture.destroy();
    expect(title.getTitle()).toBe('Thoughtful finds for everyday living | Scott Shop');
  });
});

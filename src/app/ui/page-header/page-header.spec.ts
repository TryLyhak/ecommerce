import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { PageHeader } from './page-header';

@Component({
  imports: [PageHeader],
  template: `<app-page-header title="Addresses" subtitle="Where we deliver your orders.">
    <nav crumbs>trail</nav>
    <button actions type="button">New address</button>
  </app-page-header>`,
})
class Host {}

describe('PageHeader', () => {
  it('shows one h1, the subtitle, the breadcrumbs slot and the actions slot', () => {
    TestBed.configureTestingModule({ imports: [Host] });
    const fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('h1').length).toBe(1);
    expect(element.querySelector('h1')?.textContent?.trim()).toBe('Addresses');
    expect(element.querySelector('.page-head-subtitle')?.textContent?.trim()).toBe('Where we deliver your orders.');
    expect(element.querySelector('.page-head-crumbs nav')?.textContent).toBe('trail');
    expect(element.querySelector('.page-head-actions button')?.textContent).toBe('New address');
  });
});

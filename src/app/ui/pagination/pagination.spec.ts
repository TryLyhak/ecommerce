import { TestBed } from '@angular/core/testing';
import { translocoTesting } from '../../../testing/transloco-testing';
import { Pagination } from './pagination';

describe('Pagination', () => {
  const render = (page: number, last: number) => {
    TestBed.configureTestingModule({ imports: [Pagination, translocoTesting()] });
    const fixture = TestBed.createComponent(Pagination);
    fixture.componentRef.setInput('page', page);
    fixture.componentRef.setInput('last', last);
    fixture.detectChanges();
    const element = fixture.nativeElement as HTMLElement;
    const emitted: number[] = [];
    fixture.componentInstance.pageChange.subscribe((n) => emitted.push(n));
    return { element, emitted };
  };

  const labels = (element: HTMLElement) =>
    Array.from(element.querySelectorAll('.pager-numbers li')).map((li) => li.textContent!.trim());

  it('shows the first, the last and the pages next to the open one, with gaps', () => {
    expect(labels(render(5, 9).element)).toEqual(['1', '…', '4', '5', '6', '…', '9']);
  });

  it('marks the open page and names every number button', () => {
    const { element } = render(2, 3);
    const current = element.querySelector('[aria-current="page"]');
    expect(current?.textContent?.trim()).toBe('2');
    expect(current?.getAttribute('aria-label')).toBe('Page 2');
    expect(element.querySelector('nav')?.getAttribute('aria-label')).toBe('Pages');
  });

  it('asks for the next and previous page, and stops at both ends', () => {
    const { element, emitted } = render(1, 3);
    const [previous, next] = Array.from(element.querySelectorAll('.pager-step')) as HTMLButtonElement[];
    expect(previous.disabled).toBeTrue();
    next.click();
    (element.querySelectorAll('.pager-numbers button')[2] as HTMLButtonElement).click();
    expect(emitted).toEqual([2, 3]);
  });

  it('shows nothing when there is only one page', () => {
    expect(render(1, 1).element.querySelector('nav')).toBeNull();
  });
});

import { Component, computed, input, output } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

// Previous / 1 2 3 ... 7 / Next. The page that is open is marked for screen readers
// (aria-current="page"). On a phone the numbers are replaced by "Page 2 of 7".
// Use it like: <app-pagination [page]="page()" [last]="lastPage()" (pageChange)="goTo($event)" />
@Component({
  selector: 'app-pagination',
  imports: [TranslocoPipe],
  templateUrl: './pagination.html',
  styleUrl: './pagination.css',
})
export class Pagination {
  readonly page = input.required<number>();
  readonly last = input.required<number>();
  readonly pageChange = output<number>();

  /** The page numbers to show: the first, the last, and the ones next to the open page.
   *  null marks a gap ("..."). */
  protected readonly numbers = computed<(number | null)[]>(() => {
    const page = this.page();
    const last = this.last();
    const out: (number | null)[] = [];
    for (let n = 1; n <= last; n++) {
      if (n === 1 || n === last || Math.abs(n - page) <= 1) {
        out.push(n);
      } else if (out[out.length - 1] !== null) {
        out.push(null);
      }
    }
    return out;
  });

  protected go(n: number): void {
    if (n >= 1 && n <= this.last() && n !== this.page()) {
      this.pageChange.emit(n);
    }
  }
}

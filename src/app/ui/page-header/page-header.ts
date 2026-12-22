import { Component, input } from '@angular/core';

// The top of a page: breadcrumbs (optional), the title (the page's only <h1>), one short line,
// and buttons on the other side (optional).
//   <app-page-header [title]="..." [subtitle]="...">
//     <app-breadcrumbs crumbs [items]="..." />
//     <a actions class="ui-btn" routerLink="...">New address</a>
//   </app-page-header>
@Component({
  selector: 'app-page-header',
  templateUrl: './page-header.html',
  styleUrl: './page-header.css',
})
export class PageHeader {
  readonly title = input.required<string>();
  readonly subtitle = input<string>();
}

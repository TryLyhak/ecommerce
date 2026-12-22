import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

/** One step of the trail. The last one is the current page and needs no link. */
export interface BreadcrumbItem {
  label: string;
  link?: string | unknown[];
  /** Optional address query, e.g. { category: 'fashion' } for /product-page?category=fashion */
  queryParams?: Record<string, string>;
}

// "Home / Fashion / Linen shirt": shows where the page sits in the shop.
// Screen readers hear a "Breadcrumb" navigation and "current page" on the last item.
// Use it like: <app-breadcrumbs [items]="[{ label: 'Home', link: '/' }, { label: product.name }]" />
@Component({
  selector: 'app-breadcrumbs',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './breadcrumbs.html',
  styleUrl: './breadcrumbs.css',
})
export class Breadcrumbs {
  readonly items = input.required<BreadcrumbItem[]>();
}

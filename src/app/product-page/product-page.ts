import {
  Component,
  DestroyRef,
  Injector,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { CurrencyPipe, NgTemplateOutlet, ViewportScroller } from '@angular/common';
import { ActivatedRoute, Router, RouterLink, Scroll } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocalizedPipe, localizedField } from '../pipes/localized.pipe';
import { LanguageService } from '../services/language.service';
import { PluralKeyPipe } from '../pipes/plural-key.pipe';
import { ProductCard } from '../product-card/product-card';
import { CatalogService } from '../services/catalog.service';
import { Category, Product, ProductFilters } from '../models/product.model';
import { BreadcrumbItem, Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { PageHeader } from '../ui/page-header/page-header';
import { Pagination } from '../ui/pagination/pagination';
import { Drawer } from '../ui/drawer/drawer';
import { EmptyState } from '../ui/empty-state/empty-state';

/** Wide screens show the filters in a bar; smaller ones get a "Filters" button and a drawer */
const WIDE_SCREEN = '(min-width: 992px)';

@Component({
  selector: 'app-product-page',
  imports: [
    Breadcrumbs,
    CurrencyPipe,
    Drawer,
    EmptyState,
    LocalizedPipe,
    NgTemplateOutlet,
    PageHeader,
    Pagination,
    PluralKeyPipe,
    ProductCard,
    RouterLink,
    TranslocoPipe,
  ],
  templateUrl: './product-page.html',
  styleUrl: './product-page.css',
})
export class ProductPage {
  private catalog = inject(CatalogService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private scroller = inject(ViewportScroller);
  private injector = inject(Injector);
  private destroyRef = inject(DestroyRef);
  private language = inject(LanguageService);

  readonly perPage = 12;
  readonly skeletonCards = Array.from({ length: 10 });

  // Signals: the template updates automatically when they change
  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  searchTerm = signal('');
  selectedCategory = signal(''); // category slug, '' = all
  selectedSort = signal<NonNullable<ProductFilters['sort']>>('newest');
  minPrice = signal('');
  maxPrice = signal('');
  priceError = signal('');
  total = signal(0);
  currentPage = signal(1);
  lastPage = signal(1);
  loading = signal(true);
  errorMessage = signal('');

  /** true on a computer screen: the filters sit in the bar, not in the drawer */
  wide = signal(false);
  filtersOpen = signal(false);

  /** Where Back should scroll to, once the products of that page are on screen again */
  private restorePosition: [number, number] | null = null;

  /** The chosen category with its parent (for the title and the breadcrumb trail) */
  readonly categoryPath = computed<Category[]>(() => {
    const slug = this.selectedCategory();
    for (const parent of this.categories()) {
      if (parent.slug === slug) {
        return [parent];
      }
      const child = (parent.children ?? []).find((c) => c.slug === slug);
      if (child) {
        return [parent, child];
      }
    }
    return [];
  });

  readonly currentCategory = computed(() => this.categoryPath().at(-1) ?? null);

  /** The trail "Home / Products / Fashion / Men's clothing". The last step is this page (no link).
   *  The two words come translated from the template; the list is kept until something in it changes. */
  private trail: { key: string; items: BreadcrumbItem[] } | null = null;

  crumbs(home: string, products: string): BreadcrumbItem[] {
    const path = this.categoryPath();
    const lang = this.language.lang();
    const key = [home, products, lang, ...path.map((c) => c.slug)].join('|');
    if (this.trail?.key !== key) {
      const items: BreadcrumbItem[] = [{ label: home, link: '/' }];
      if (path.length === 0) {
        items.push({ label: products });
      } else {
        items.push({ label: products, link: '/product-page' });
        path.forEach((category, index) => {
          const last = index === path.length - 1;
          items.push({
            label: localizedField(category, 'name', lang),
            link: last ? undefined : ['/product-page'],
            queryParams: last ? undefined : { category: category.slug },
          });
        });
      }
      this.trail = { key, items };
    }
    return this.trail.items;
  }

  /** How many filters are on (shown on the phone "Filters" button). Sort is not a filter. */
  readonly activeCount = computed(
    () => (this.selectedCategory() ? 1 : 0) + (this.minPrice() || this.maxPrice() ? 1 : 0),
  );

  constructor() {
    // Follow the screen width (the bar on a computer, the drawer on smaller screens)
    const media = window.matchMedia(WIDE_SCREEN);
    this.wide.set(media.matches);
    const onChange = (event: MediaQueryListEvent) => {
      this.wide.set(event.matches);
      if (event.matches) {
        this.filtersOpen.set(false);
      }
    };
    media.addEventListener('change', onChange);
    this.destroyRef.onDestroy(() => media.removeEventListener('change', onChange));

    // Back / Forward: the router gives the old scroll place. It tries to scroll at once, but
    // the list is still loading then, so remember it and scroll again after the products show.
    const events = this.router.events.subscribe((event) => {
      if (event instanceof Scroll) {
        this.restorePosition = event.position;
      }
    });
    this.destroyRef.onDestroy(() => events.unsubscribe());
  }

  ngOnInit(): void {
    // Load the categories once, for the dropdown, the title and the trail
    this.catalog.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: (err) => console.error('Error loading categories:', err),
    });

    // Runs on first load and whenever the address query changes
    // (?search=, ?category=, ?sort=, ?min_price=, ?max_price=, ?page=), so Back, refresh
    // and a shared link show the same list
    this.route.queryParamMap.subscribe((params) => {
      this.searchTerm.set(params.get('search')?.trim() ?? '');
      this.selectedCategory.set(params.get('category') ?? '');
      this.minPrice.set(params.get('min_price') ?? '');
      this.maxPrice.set(params.get('max_price') ?? '');

      const sort = params.get('sort');
      this.selectedSort.set(sort === 'price_asc' || sort === 'price_desc' ? sort : 'newest');

      // A missing or broken ?page= means page 1
      const page = Number(params.get('page'));
      this.currentPage.set(Number.isInteger(page) && page > 1 ? page : 1);
      this.loadProducts();
    });
  }

  loadProducts(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    this.catalog
      .getProducts({
        search: this.searchTerm(),
        category: this.selectedCategory(),
        sort: this.selectedSort(),
        min_price: this.minPrice() ? Number(this.minPrice()) : undefined,
        max_price: this.maxPrice() ? Number(this.maxPrice()) : undefined,
        page: this.currentPage(),
        per_page: this.perPage,
      })
      .subscribe({
        next: (response) => {
          this.products.set(response.data);
          this.total.set(response.meta.total);
          this.lastPage.set(response.meta.last_page);
          this.loading.set(false);
          this.restoreScroll();
        },
        error: (err) => {
          console.error('Error loading products:', err);
          this.errorMessage.set('catalog.loadError'); // translation keys from here on
          this.loading.set(false);
          this.restorePosition = null;
        },
      });
  }

  // After Back: scroll to the old place once the cards are drawn (they make the page tall again)
  private restoreScroll(): void {
    const position = this.restorePosition;
    this.restorePosition = null;
    if (position) {
      afterNextRender(() => this.scroller.scrollToPosition(position), { injector: this.injector });
    }
  }

  // Called by the category dropdown
  onCategoryChange(event: Event): void {
    const slug = (event.target as HTMLSelectElement).value;
    this.updateFilters({ category: slug || null });
  }

  // Called by the sort dropdown
  onSortChange(event: Event): void {
    const sort = (event.target as HTMLSelectElement).value;
    this.updateFilters({ sort: sort === 'newest' ? null : sort });
  }

  // The ✕ on one tag removes only that filter
  removeCategory(): void {
    this.updateFilters({ category: null });
  }

  removePrice(): void {
    this.priceError.set('');
    this.updateFilters({ min_price: null, max_price: null });
  }

  // "Clear filters" keeps the search word but removes category, sort and price.
  // On the "nothing found" screen it also clears the search word (includeSearch = true).
  clearFilters(includeSearch = false): void {
    this.priceError.set('');
    this.updateFilters({
      category: null,
      sort: null,
      min_price: null,
      max_price: null,
      ...(includeSearch ? { search: null } : {}),
    });
  }

  // Called by the Apply button (or the Enter key) in the price boxes
  applyPrice(minValue: string, maxValue: string): void {
    const min = minValue.trim();
    const max = maxValue.trim();

    // Empty is fine. Anything else must be a number that is 0 or more
    const isInvalid = (value: string) => value !== '' && (isNaN(Number(value)) || Number(value) < 0);

    if (isInvalid(min) || isInvalid(max)) {
      this.priceError.set('catalog.priceInvalid');
      return;
    }

    if (min !== '' && max !== '' && Number(min) > Number(max)) {
      this.priceError.set('catalog.priceOrder');
      return;
    }

    this.priceError.set('');
    this.updateFilters({ min_price: min || null, max_price: max || null });
  }

  // Changes only the given parts of the address. A null value removes that part.
  // Any filter change starts again on page 1 (so ?page= is removed).
  private updateFilters(changes: Record<string, string | null>): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: null, ...changes },
      queryParamsHandling: 'merge',
    });
  }

  // Used by the pagination
  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    // The page goes into the address (?page=2); the router then loads it and scrolls to the top
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: page > 1 ? page : null },
      queryParamsHandling: 'merge',
    });
  }
}

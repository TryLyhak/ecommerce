import {
  Component,
  DestroyRef,
  Injector,
  afterNextRender,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { CurrencyPipe, NgTemplateOutlet, ViewportScroller } from '@angular/common';
import { ActivatedRoute, Router, RouterLink, Scroll } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { EMPTY, Subject, catchError, finalize, switchMap, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { LocalizedPipe, localizedField } from '../pipes/localized.pipe';
import { LanguageService } from '../services/language.service';
import { PluralKeyPipe } from '../pipes/plural-key.pipe';
import { ProductCard } from '../product-card/product-card';
import { CatalogService } from '../services/catalog.service';
import { Brand, Category, Product, ProductFilters } from '../models/product.model';
import { BreadcrumbItem, Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { PageHeader } from '../ui/page-header/page-header';
import { Pagination } from '../ui/pagination/pagination';
import { Drawer } from '../ui/drawer/drawer';
import { EmptyState } from '../ui/empty-state/empty-state';

/** Wide screens show the filters in a bar; smaller ones get a "Filters" button and a drawer */
const WIDE_SCREEN = '(min-width: 992px)';

/** The popular products are asked for again after this time, so their prices do not get old */
const POPULAR_FRESH_MS = 5 * 60 * 1000;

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
  host: {
    // A click anywhere outside the brand dropdown closes it
    '(document:click)': 'onDocumentClick($event)',
  },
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
  // 'best' (the best match first) is the default while searching, 'newest' otherwise
  selectedSort = signal<'best' | NonNullable<ProductFilters['sort']>>('newest');
  // Shown when nothing was found, so the page is never a dead end
  popular = signal<Product[]>([]);
  minPrice = signal('');
  maxPrice = signal('');
  brands = signal<Brand[]>([]); // every brand the shop has (loaded once)
  selectedBrands = signal<string[]>([]); // from ?brand=Nova&brand=Lite
  inStockOnly = signal(false); // from ?in_stock=1
  brandOpen = signal(false); // the brand dropdown on a computer
  priceError = signal('');
  total = signal(0);
  currentPage = signal(1);
  lastPage = signal(1);
  loading = signal(true);
  errorMessage = signal('');

  private readonly brandBox = viewChild<ElementRef<HTMLElement>>('brandBox');
  private readonly brandButton = viewChild<ElementRef<HTMLButtonElement>>('brandButton');

  /** true on a computer screen: the filters sit in the bar, not in the drawer */
  wide = signal(false);
  filtersOpen = signal(false);

  /** After a tag's ✕: which tag should get the focus once the list is drawn again */
  private tagFocusIndex: number | null = null;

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
    () =>
      (this.selectedCategory() ? 1 : 0) +
      (this.minPrice() || this.maxPrice() ? 1 : 0) +
      this.selectedBrands().length + // each brand has its own tag
      (this.inStockOnly() ? 1 : 0),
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

    this.productRequests
      .pipe(
        switchMap((quiet) => this.fetchProducts(quiet)),
        takeUntilDestroyed(),
      )
      .subscribe();
  }

  ngOnInit(): void {
    // Load the categories once, for the dropdown, the title and the trail
    this.catalog.getCategories().subscribe({
      next: (categories) => this.categories.set(categories),
      error: (err) => console.error('Error loading categories:', err),
    });

    // Load the brands once. With no brands the brand control is not shown at all.
    this.catalog.getBrands().subscribe({
      next: (brands) => this.brands.set(brands),
      error: (err) => console.error('Error loading brands:', err),
    });

    // Runs on first load and whenever the address query changes
    // (?search=, ?category=, ?brand=, ?in_stock=, ?sort=, ?min_price=, ?max_price=, ?page=), so Back, refresh
    // and a shared link show the same list
    this.route.queryParamMap.subscribe((params) => {
      this.searchTerm.set(params.get('search')?.trim() ?? '');
      this.selectedCategory.set(params.get('category') ?? '');
      this.minPrice.set(params.get('min_price') ?? '');
      this.maxPrice.set(params.get('max_price') ?? '');
      // ?brand=Nova&brand=Lite (empty ones and repeats are dropped)
      this.selectedBrands.set([...new Set(params.getAll('brand').map((b) => b.trim()).filter((b) => b !== ''))]);
      this.inStockOnly.set(params.get('in_stock') === '1');

      const sort = params.get('sort');
      this.selectedSort.set(
        sort === 'price_asc' || sort === 'price_desc' || sort === 'newest' ? sort : this.defaultSort(),
      );

      // A missing or broken ?page= means page 1
      const page = Number(params.get('page'));
      this.currentPage.set(Number.isInteger(page) && page > 1 ? page : 1);
      this.loadProducts();
      this.restoreTagFocus();
    });
  }

  // Each request to load (true = quietly); switchMap drops the answer of an older one (quick
  // typing, or a flash sale ending on several cards at once), so the newest list always wins
  private productRequests = new Subject<boolean>();
  // The sale end times already reloaded for (at most one reload each, so no loop)
  private reloadedSaleEnds = new Set<string>();

  loadProducts(): void {
    this.productRequests.next(false);
  }

  // A card's flash sale ended: get the new prices quietly. The cards stay on screen (no
  // skeleton), so a keyboard user keeps the focus, and a failure keeps the current list.
  onSaleEnded(endsAt: string): void {
    if (this.reloadedSaleEnds.has(endsAt)) {
      return;
    }
    this.reloadedSaleEnds.add(endsAt);
    this.productRequests.next(true);
  }

  private fetchProducts(quiet: boolean) {
    if (!quiet) {
      this.loading.set(true);
      this.errorMessage.set('');
    }

    const sort = this.selectedSort();
    return this.catalog
      .getProducts({
        search: this.searchTerm(),
        category: this.selectedCategory(),
        // Brands and "in stock" are only sent when they are on
        ...(this.selectedBrands().length ? { brand: this.selectedBrands() } : {}),
        ...(this.inStockOnly() ? { in_stock: true } : {}),
        // Without a sort the API puts the best match first
        sort: sort === 'best' ? undefined : sort,
        min_price: this.minPrice() ? Number(this.minPrice()) : undefined,
        max_price: this.maxPrice() ? Number(this.maxPrice()) : undefined,
        page: this.currentPage(),
        per_page: this.perPage,
      })
      .pipe(
        tap((response) => {
          this.products.set(response.data);
          this.total.set(response.meta.total);
          this.lastPage.set(response.meta.last_page);
          if (response.meta.total === 0) {
            this.loadPopular();
          }
          this.loading.set(false);
          this.restoreScroll();
        }),
        catchError((err) => {
          console.error('Error loading products:', err);
          if (quiet) {
            return EMPTY; // the list on screen stays as it is
          }
          // Translation keys from here on. 429 = too many searches in a minute: say to wait
          this.errorMessage.set(err.status === 429 ? 'common.errors.tooMany' : 'catalog.loadError');
          this.loading.set(false);
          this.restorePosition = null;
          return EMPTY; // the next request still works
        }),
      );
  }

  private popularLoading = false;
  private popularLoadedAt: number | null = null; // null = not loaded yet, or the last try failed

  // A few popular products for the "nothing found" screen. Several searches without results use
  // the same answer; after a failure the next such search tries again.
  private loadPopular(): void {
    const fresh = this.popularLoadedAt !== null && Date.now() - this.popularLoadedAt < POPULAR_FRESH_MS;
    if (this.popularLoading || fresh) {
      return;
    }
    this.popularLoading = true;
    this.catalog
      .getHome()
      .pipe(
        finalize(() => (this.popularLoading = false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe({
        next: (home) => {
          const list = home.best_sellers.length ? home.best_sellers : home.featured;
          this.popular.set(list.slice(0, 4));
          this.popularLoadedAt = Date.now();
        },
        error: () => {
          // Only a bonus: the page works without it. Old products could have wrong prices: hide them.
          this.popular.set([]);
          this.popularLoadedAt = null;
        },
      });
  }

  private defaultSort(): 'best' | 'newest' {
    return this.searchTerm() ? 'best' : 'newest';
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
    this.updateFilters({ sort: sort === this.defaultSort() ? null : sort });
  }

  // The ✕ on one tag removes only that filter
  removeCategory(): void {
    this.updateFilters({ category: null });
  }

  // A brand checkbox: add or remove that brand
  toggleBrand(name: string, checked: boolean): void {
    const others = this.selectedBrands().filter((b) => b !== name);
    const brands = checked ? [...others, name] : others;
    this.updateFilters({ brand: brands.length ? brands : null });
  }

  removeBrand(name: string): void {
    this.toggleBrand(name, false);
  }

  // The "In stock only" checkbox
  setInStock(checked: boolean): void {
    this.updateFilters({ in_stock: checked ? '1' : null });
  }

  // ---- The brand dropdown on a computer (same keyboard rules as the account menu) ----
  toggleBrandMenu(): void {
    this.brandOpen.update((open) => !open);
  }

  // Escape closes the list and puts the focus back on its button
  onBrandKeydown(event: KeyboardEvent): void {
    if (event.key === 'Escape' && this.brandOpen()) {
      event.preventDefault();
      event.stopPropagation();
      this.brandOpen.set(false);
      this.brandButton()?.nativeElement.focus();
    }
  }

  // Tab out of the dropdown closes it
  onBrandFocusOut(event: FocusEvent): void {
    const next = event.relatedTarget as Node | null;
    if (next && !this.brandBox()?.nativeElement.contains(next)) {
      this.brandOpen.set(false);
    }
  }

  onDocumentClick(event: MouseEvent): void {
    const box = this.brandBox()?.nativeElement;
    if (this.brandOpen() && box && !box.contains(event.target as Node)) {
      this.brandOpen.set(false);
    }
  }

  // A tag's ✕ was pressed: remember its place first (before the filter is removed),
  // so the focus can go to the tag that takes its place
  rememberTag(event: Event): void {
    const tag = (event.currentTarget as HTMLElement).closest('.ui-tag');
    if (tag) {
      this.tagFocusIndex = [...(tag.parentElement?.parentElement?.querySelectorAll('.ui-tag') ?? [])].indexOf(tag);
    }
  }

  // Focus the next tag (or the one before it); with no tags left, the first filter control
  private restoreTagFocus(): void {
    const index = this.tagFocusIndex;
    if (index === null) {
      return;
    }
    this.tagFocusIndex = null;
    afterNextRender(
      () => {
        const tags = [...document.querySelectorAll<HTMLElement>('.active-filters .ui-tag')];
        const target =
          tags[index] ??
          tags[index - 1] ??
          document.querySelector<HTMLElement>('.filters-button, #filter-category');
        target?.focus();
      },
      { injector: this.injector },
    );
  }

  removePrice(): void {
    this.priceError.set('');
    this.updateFilters({ min_price: null, max_price: null });
  }

  // "Clear filters" keeps the search word but removes category, brands, in stock, sort and price.
  // On the "nothing found" screen it also clears the search word (includeSearch = true).
  clearFilters(includeSearch = false): void {
    this.priceError.set('');
    this.updateFilters({
      category: null,
      brand: null,
      in_stock: null,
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
  private updateFilters(changes: Record<string, string | string[] | null>): void {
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

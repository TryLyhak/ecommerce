import { Component, DestroyRef, ElementRef, Injector, afterNextRender, computed, effect, inject, signal, viewChild } from '@angular/core';
import { NgTemplateOutlet, ViewportScroller } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Slider } from '../slider/slider';
import { ProductCard } from '../product-card/product-card';
import { CatalogService } from '../services/catalog.service';
import { RecentlyViewedStore } from '../services/recently-viewed-store.service';
import { showToast } from '../utils/toast';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { Banner, FlashSale, HomeSections, Product } from '../models/product.model';
import { Countdown } from '../countdown/countdown';
import { LocalizedPipe } from '../pipes/localized.pipe';
import { PluralKeyPipe } from '../pipes/plural-key.pipe';
import { LineArt } from '../ui/line-art/line-art';
import { EmptyState } from '../ui/empty-state/empty-state';
import { scrollBehavior } from '../utils/motion';

// One product row of the home page (its title and the products the server chose).
// The id is the anchor: the header's "Best sellers" link jumps to #home-bestSellers.
interface ProductSection {
  id: string;
  title: string; // translation key
  products: Product[];
}

// One full row on a computer (5 columns). home.css shows fewer on smaller screens, so no row has a gap.
const ROW_SIZE = 5;

// The products of one row: first the ones not shown higher on the page. A small shop may not have
// enough of those; then a product is shown again rather than leaving the row nearly empty.
function pickRow(products: Product[], shownAbove: Product[]): Product[] {
  const shownIds = new Set(shownAbove.map((product) => product.id));
  const fresh = products.filter((product) => !shownIds.has(product.id));
  const repeated = products.filter((product) => shownIds.has(product.id));
  return [...fresh, ...repeated].slice(0, ROW_SIZE);
}

// A promo tile, built only from what the server sent (no invented offers)
interface PromoTile {
  kind: 'flash' | 'new' | 'best';
  kicker: string; // translation keys
  title: string;
  titleParams?: Record<string, unknown>;
  action: string;
  fragment: string; // the home section it jumps to
  photo: string | null; // the first product photo of that group
  endsAt?: string; // flash sale only: the countdown
}

@Component({
  selector: 'app-home',
  imports: [
    Slider,
    ProductCard,
    RouterModule,
    NgTemplateOutlet,
    Countdown,
    TranslocoPipe,
    LocalizedPipe,
    PluralKeyPipe,
    LineArt,
    EmptyState,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private catalog = inject(CatalogService);
  private recentlyViewedStore = inject(RecentlyViewedStore);
  readonly skeletonCards = Array.from({ length: 5 });
  private readonly categoryRow = viewChild<ElementRef<HTMLElement>>('categoryRow');

  // Signals: the template re-renders automatically when they change
  sections = signal<HomeSections | null>(null);
  loading = signal(true);
  errorMessage = signal('');

  // The carousel banners: null while the first answer is on its way, [] = the 2 standard slides.
  // A later reload (e.g. after a flash sale ends) keeps the banners on screen meanwhile.
  banners = signal<Banner[] | null>(null);

  // The flash sales running right now (the section is hidden when there are none)
  flashSales = signal<FlashSale[]>([]);

  readonly categories = computed(() => this.sections()?.categories ?? []);

  // "Trending now" (best sellers) comes after the tiles; "Recommended for you" (featured) and
  // "New arrivals" after the trust strip. An empty one is hidden.
  readonly trending = computed<ProductSection>(() => ({
    id: 'home-bestSellers',
    title: 'home.sections.trending',
    products: pickRow(this.sections()?.best_sellers ?? [], []),
  }));
  readonly laterSections = computed<ProductSection[]>(() => {
    const trending = this.trending().products;
    const recommended = pickRow(this.sections()?.featured ?? [], trending);
    const newArrivals = pickRow(this.sections()?.new_arrivals ?? [], [...trending, ...recommended]);
    return [
      { id: 'home-featured', title: 'home.sections.recommended', products: recommended },
      { id: 'home-newArrivals', title: 'home.sections.newArrivals', products: newArrivals },
    ];
  });

  // The last products this visitor looked at (their own list only; hidden when empty)
  readonly recentlyViewed = computed(() => this.recentlyViewedStore.products() ?? []);
  clearing = signal(false);

  // True when the shop has no product to show at all
  readonly empty = computed(
    () => this.trending().products.length === 0 && this.laterSections().every((section) => section.products.length === 0),
  );

  // The promo tiles: the running flash sale (only while one runs), new arrivals, best sellers
  readonly tiles = computed<PromoTile[]>(() => {
    const home = this.sections();
    const tiles: PromoTile[] = [];
    const sale = this.flashSales().find((item) => item.products.length > 0);
    if (sale) {
      // The biggest discount among the products the server put in this sale
      const best = Math.max(
        0,
        ...sale.products.map((item) =>
          item.price > 0 ? Math.round(((item.price - item.current_price) / item.price) * 100) : 0,
        ),
      );
      tiles.push({
        kind: 'flash',
        kicker: 'flash.title',
        title: best > 0 ? 'home.tiles.upTo' : 'home.tiles.flashTitle',
        titleParams: { percent: best },
        action: 'home.tiles.flashAction',
        fragment: 'deals',
        photo: sale.products[0].main_image,
        endsAt: sale.ends_at,
      });
    }
    if (home?.new_arrivals.length) {
      tiles.push({
        kind: 'new',
        kicker: 'home.sections.newArrivals',
        title: 'home.tiles.newTitle',
        action: 'home.tiles.newAction',
        fragment: 'home-newArrivals',
        photo: home.new_arrivals[0].main_image,
      });
    }
    if (home?.best_sellers.length) {
      tiles.push({
        kind: 'best',
        kicker: 'home.sections.bestSellers',
        title: 'home.tiles.bestTitle',
        action: 'home.tiles.bestAction',
        fragment: 'home-bestSellers',
        photo: home.best_sellers[0].main_image,
      });
    }
    // "New arrivals" alone would be one big, nearly empty box, and its products are on this page anyway
    return tiles.length === 1 && tiles[0].kind === 'new' ? [] : tiles;
  });

  // The ‹ › buttons of the category row (phones): scroll by most of its width
  scrollCategories(direction: 1 | -1): void {
    const row = this.categoryRow()?.nativeElement;
    row?.scrollBy({ left: direction * row.clientWidth * 0.8, behavior: scrollBehavior() });
  }

  private readonly flashSalesAnswered = signal(false);

  constructor() {
    this.jumpToLinkedSection();
  }

  // "Top deals" (/#deals) and "Best sellers" (/#home-bestSellers) from another page: the router scrolls
  // at once, but the sections are still loading then. So scroll again, once, when they are on the page.
  private jumpToLinkedSection(): void {
    const scroller = inject(ViewportScroller);
    const injector = inject(Injector);
    const section = inject(ActivatedRoute).snapshot.fragment;

    // Stop below the sticky header (its height is the scroll-padding in styles.css)
    scroller.setOffset(() => [0, parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0]);
    inject(DestroyRef).onDestroy(() => scroller.setOffset([0, 0]));

    if (!section) {
      return;
    }
    const waiting = effect(() => {
      if (this.loading() || !this.flashSalesAnswered()) {
        return;
      }
      waiting.destroy();
      afterNextRender(
        () => {
          // A visitor who already scrolled stays where they are
          if (scroller.getScrollPosition()[1] === 0) {
            scroller.scrollToAnchor(section);
          }
        },
        { injector },
      );
    });
  }

  ngOnInit(): void {
    this.loadProducts();
    this.loadFlashSales(true);
    this.recentlyViewedStore.load().subscribe();
  }

  // The Clear button of "Recently viewed"
  clearRecentlyViewed(): void {
    this.clearing.set(true);
    this.recentlyViewedStore.clear().subscribe({
      next: () => {
        this.clearing.set(false);
        showToast('success', translate('home.recentlyCleared'));
      },
      error: () => {
        this.clearing.set(false);
        showToast('error', translate('home.recentlyClearFailed'));
      },
    });
  }

  // justOpened: share the header's question. A sale that ended always asks again.
  loadFlashSales(justOpened = false): void {
    this.catalog.getActiveFlashSales(justOpened).subscribe({
      next: (sales) => {
        this.flashSales.set(sales);
        this.flashSalesAnswered.set(true);
      },
      // The flash section is a bonus: if it fails, the rest of the page still works
      error: () => {
        this.flashSales.set([]);
        this.flashSalesAnswered.set(true);
      },
    });
  }

  // A countdown reached 0: the server now gives the normal prices, so load everything again.
  // The tile and every sale have their own countdown. Those that end at the same moment load once;
  // a sale that ends a second later still loads again.
  private reloading = false;
  onFlashSaleEnded(): void {
    if (this.reloading) {
      return;
    }
    this.reloading = true;
    setTimeout(() => (this.reloading = false));
    this.loadFlashSales();
    this.loadProducts(true);
  }

  // The home sections come in one request (GET /home).
  // quietly: the page stays on screen meanwhile, so someone who is reading keeps their place
  loadProducts(quietly = false): void {
    this.loading.set(!quietly);
    this.errorMessage.set('');

    this.catalog.getHome().subscribe({
      next: (home) => {
        this.sections.set(home);
        this.banners.set(home.banners ?? []);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('home.loadErrorText'); // a translation key
        this.banners.update((banners) => banners ?? []); // fall back to the standard slides
        this.loading.set(false);
      },
    });
  }
}

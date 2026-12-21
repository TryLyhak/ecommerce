import { Component, computed, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterModule } from '@angular/router';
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

// One product row of the home page (its title and the products the server chose)
interface ProductSection {
  key: 'featured' | 'newArrivals' | 'bestSellers';
  products: Product[];
  link: string | null; // "View all" goes here (null = no link)
}

@Component({
  selector: 'app-home',
  imports: [Slider, ProductCard, RouterModule, NgTemplateOutlet, Countdown, TranslocoPipe, LocalizedPipe, PluralKeyPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private catalog = inject(CatalogService);
  private recentlyViewedStore = inject(RecentlyViewedStore);
  readonly skeletonCards = Array.from({ length: 4 });

  // Signals: the template re-renders automatically when they change
  sections = signal<HomeSections | null>(null);
  loading = signal(true);
  errorMessage = signal('');

  // The carousel banners: null while the first answer is on its way, [] = the 2 standard slides.
  // A later reload (e.g. after a flash sale ends) keeps the banners on screen meanwhile.
  banners = signal<Banner[] | null>(null);

  // The flash sales running right now (the section is hidden when there are none)
  flashSales = signal<FlashSale[]>([]);

  // Featured, then (after the categories) New arrivals and Best sellers. An empty one is hidden.
  readonly firstSections = computed(() => this.productSections().slice(0, 1));
  readonly laterSections = computed(() => this.productSections().slice(1));
  readonly categories = computed(() => this.sections()?.categories ?? []);

  // The last products this visitor looked at (their own list only; hidden when empty)
  readonly recentlyViewed = computed(() => this.recentlyViewedStore.products() ?? []);
  clearing = signal(false);

  // True when the shop has no product to show at all
  readonly empty = computed(() => this.productSections().every((section) => section.products.length === 0));

  private productSections = computed<ProductSection[]>(() => {
    const home = this.sections();
    return [
      { key: 'featured', products: home?.featured ?? [], link: null },
      { key: 'newArrivals', products: home?.new_arrivals ?? [], link: '/product-page' },
      { key: 'bestSellers', products: home?.best_sellers ?? [], link: null },
    ];
  });

  ngOnInit(): void {
    this.loadProducts();
    this.loadFlashSales();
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

  loadFlashSales(): void {
    this.catalog.getActiveFlashSales().subscribe({
      next: (sales) => this.flashSales.set(sales),
      // The flash section is a bonus: if it fails, the rest of the page still works
      error: () => this.flashSales.set([]),
    });
  }

  // A countdown reached 0: the server now gives the normal prices, so load everything again
  onFlashSaleEnded(): void {
    this.loadFlashSales();
    this.loadProducts();
  }

  // The home sections come in one request (GET /home)
  loadProducts(): void {
    this.loading.set(true);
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

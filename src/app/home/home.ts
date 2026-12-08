import { Component, inject, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Slider } from '../slider/slider';
import { ProductCard } from '../product-card/product-card';
import { CatalogService } from '../services/catalog.service';
import { FlashSale, Product } from '../models/product.model';
import { Countdown } from '../countdown/countdown';

import { TranslocoPipe } from '@jsverse/transloco';
@Component({
  selector: 'app-home',
  imports: [Slider, ProductCard, RouterModule, Countdown, TranslocoPipe],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  private catalog = inject(CatalogService);
  readonly skeletonCards = Array.from({ length: 4 });

  // Signals: the template re-renders automatically when they change
  products = signal<Product[]>([]);
  loading = signal(true);
  errorMessage = signal('');

  // The flash sales running right now (the section is hidden when there are none)
  flashSales = signal<FlashSale[]>([]);

  ngOnInit(): void {
    this.loadProducts();
    this.loadFlashSales();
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

  loadProducts(): void {
    this.loading.set(true);
    this.errorMessage.set('');

    // The home page shows the 8 newest products
    this.catalog.getProducts({ per_page: 8, sort: 'newest' }).subscribe({
      next: (response) => {
        this.products.set(response.data);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.errorMessage.set('home.loadErrorText'); // a translation key
        this.loading.set(false);
      },
    });
  }
}

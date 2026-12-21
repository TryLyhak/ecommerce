import {
  Component,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { toKHRPipe } from '../custom-pipe/to-khr-pipe';
import { CartStore } from '../services/cart-store.service';
import { WishlistStore } from '../services/wishlist-store.service';
import { RecentlyViewedStore } from '../services/recently-viewed-store.service';
import { CompareStore } from '../services/compare-store.service';
import { toggleCompare } from '../utils/compare-toggle';
import { AuthService } from '../services/auth.service';
import { showToast } from '../utils/toast';
import { loginUrlTree } from '../utils/safe-return-url';
import { apiErrorMessage } from '../utils/api-error';
import { CatalogService } from '../services/catalog.service';
import { ProductCard } from '../product-card/product-card';
import { Product, ProductVariant } from '../models/product.model';
import { ProductReviews } from '../product-reviews/product-reviews';
import { StarRating } from '../star-rating/star-rating';
import { Countdown } from '../countdown/countdown';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { LocalizedPipe, localizedField } from '../pipes/localized.pipe';
import { LanguageService } from '../services/language.service';
import { GalleryImage, ProductGallery } from '../product-gallery/product-gallery';
import { TranslatedTitleStrategy } from '../i18n/translated-title.strategy';

// One option type with its values, e.g. Size: S, M, L
interface OptionGroup {
  id: number;
  name: string;
  name_km: string | null;
  values: { id: number; value: string; value_km: string | null }[];
}
@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [
    CurrencyPipe,
    toKHRPipe,
    RouterLink,
    ProductCard,
    ProductReviews,
    StarRating,
    Countdown,
    TranslocoPipe,
    LocalizedPipe,
    ProductGallery,
  ],
  templateUrl: './product-detail.html',
  styleUrls: ['./product-detail.css'],
})
export class ProductDetail {
  private language = inject(LanguageService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private catalog = inject(CatalogService);
  private cart = inject(CartStore);
  private wishlist = inject(WishlistStore);
  private auth = inject(AuthService);
  private recentlyViewed = inject(RecentlyViewedStore);
  private compare = inject(CompareStore);

  // The compare button (guests too)
  inCompare = computed(() => this.compare.ids().includes(this.product()?.id ?? 0));
  comparing = signal(false);

  toggleCompare(): void {
    const product = this.product();
    if (product) {
      this.comparing.set(true);
      toggleCompare(this.compare, product.id, () => this.comparing.set(false));
    }
  }

  // Signals: the template updates automatically when they change
  product = signal<Product | null>(null);
  related = signal<Product[]>([]);
  loading = signal(true);
  notFound = signal(false);

  // ---- Gallery (shown by <app-product-gallery>) ----
  // All pictures of the product: the main one first, then the others
  gallery = computed<GalleryImage[]>(() => {
    const item = this.product();
    if (!item) {
      return [];
    }

    const images = [...(item.images ?? [])].sort(
      (a, b) => Number(b.is_main) - Number(a.is_main),
    );

    if (images.length > 0) {
      return images.map((image) => ({
        url: image.url,
        alt: image.alt_text || localizedField(item, 'name', this.language.lang()),
      }));
    }

    // Fallback: a product with only a main image
    return item.main_image
      ? [{ url: item.main_image, alt: localizedField(item, 'name', this.language.lang()) }]
      : [];
  });

  // ---- Wishlist ----
  saving = signal(false);
  isSaved = computed(() => {
    const item = this.product();
    return item ? this.wishlist.has(item.id) : false;
  });
  // ---- Variants (Size, Color...) ----

  // The customer's choices: option type id -> value id
  selectedOptions = signal<Record<number, number>>({});

  // The pickers, built from the variants of the product
  optionGroups = computed<OptionGroup[]>(() => {
    const groups = new Map<number, OptionGroup>();

    for (const variant of this.product()?.variants ?? []) {
      if (variant.is_active === false) {
        continue;
      }

      for (const option of variant.options) {
        let group = groups.get(option.attribute_id);
        if (!group) {
          group = {
            id: option.attribute_id,
            name: option.attribute,
            name_km: option.attribute_km,
            values: [],
          };
          groups.set(option.attribute_id, group);
        }
        if (!group.values.some((value) => value.id === option.value_id)) {
          group.values.push({ id: option.value_id, value: option.value, value_km: option.value_km });
        }
      }
    }

    return [...groups.values()];
  });

  // The variant that matches ALL the choices (null until everything is chosen)
  selectedVariant = computed<ProductVariant | null>(() => {
    const groups = this.optionGroups();
    const chosen = this.selectedOptions();

    if (groups.length === 0 || groups.some((group) => !chosen[group.id])) {
      return null;
    }

    return this.findVariant(chosen);
  });

  // What the page shows: the variant when one is chosen, otherwise the product
  shownPrice = computed(
    () =>
      this.selectedVariant()?.current_price ??
      this.product()?.current_price ??
      0,
  );
  shownOnSale = computed(
    () => this.selectedVariant()?.on_sale ?? this.product()?.on_sale ?? false,
  );
  shownOldPrice = computed(() => {
    const variant = this.selectedVariant();
    // A variant without its own price uses the product price
    return variant
      ? (variant.price ?? this.product()?.price ?? 0)
      : (this.product()?.price ?? 0);
  });
  // The flash sale of what is shown. A chosen variant has its own (null when its normal sale is cheaper).
  shownFlashSale = computed(() => {
    const variant = this.selectedVariant();
    return variant ? (variant.flash_sale ?? null) : (this.product()?.flash_sale ?? null);
  });
  shownStock = computed(
    () =>
      this.selectedVariant()?.stock_status ??
      this.product()?.stock_status ??
      'out_of_stock',
  );

  constructor() {
    // Tab title: the product's name in the chosen language, e.g. "Wireless Earbuds | Scott Shop"
    inject(TranslatedTitleStrategy).useDataTitle(() => {
      const product = this.product();
      return product ? (lang) => localizedField(product, 'name', lang) : null;
    });
  }

  ngOnInit(): void {
    // Subscribing (instead of reading once) means the page also reloads when
    // you click a related product, because the slug in the address changes
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      if (slug) {
        this.loadProduct(slug);
      }
    });
  }

  private loadProduct(slug: string): void {
    this.loading.set(true);
    this.notFound.set(false);

    this.catalog.getProduct(slug).subscribe({
      next: (response) => {
        this.product.set(response.data);
        this.related.set(response.related);
        this.loading.set(false);
        this.recentlyViewed.record(response.data); // for "Recently viewed" on the home page

        // (the gallery goes back to the first picture by itself)
        this.selectedOptions.set({}); // a new product starts with no choices

        window.scrollTo({ top: 0 });
      },
      error: () => {
        // The API answers 404 for unknown and draft products
        this.product.set(null);
        this.notFound.set(true);
        this.loading.set(false);
      },
    });
  }

  // The flash sale just ended: ask the server for the new prices.
  // Only the product data changes; the customer's choices and picture stay.
  refreshPrices(): void {
    const product = this.product();
    if (!product) {
      return;
    }

    this.catalog.getProduct(product.slug).subscribe({
      next: (response) => {
        this.product.set(response.data);
        this.related.set(response.related);
      },
    });
  }

  addProductToCart(): void {
    const product = this.product();
    if (!product) {
      return;
    }

    // A product with options adds the chosen variant (the button is off until one is chosen)
    this.cart.add(product, 1, this.selectedVariant()).subscribe({
      next: () => showToast('success', translate('product.added')),
      error: (err) => showToast('error', this.cart.errorMessage(err)),
    });
  }

  // The "Save to wishlist" button: save the product, or remove it if it is already saved
  // The address of this page's reviews, e.g. /product/t-shirt#reviews
  // (a plain href="#reviews" would point to the home page because of <base href="/">)
  reviewsHref(): string {
    return this.router.url.split('#')[0] + '#reviews';
  }

  // The star rating link: scroll to the reviews and move keyboard focus there
  goToReviews(event: Event): void {
    event.preventDefault();
    const section = document.getElementById('reviews');
    if (!section) {
      return;
    }
    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    section.focus({ preventScroll: true });
  }

  toggleWishlist(): void {
    const product = this.product();
    if (!product) {
      return;
    }

    // Visitors need an account, because the wishlist is stored in the database
    // The heart is remembered and saved right after signing in, then they come back here
    if (!this.auth.isLoggedIn()) {
      this.wishlist.rememberForAfterSignIn(product.id);
      showToast('info', translate('product.signInToSave'));
      this.router.navigateByUrl(loginUrlTree(this.router, this.router.url));
      return;
    }

    if (this.saving()) {
      return;
    }

    this.saving.set(true);
    const request = this.isSaved()
      ? this.wishlist.remove(product.id)
      : this.wishlist.add(product.id);

    request.subscribe({
      next: () => {
        this.saving.set(false);
        showToast(
          'success',
          translate(this.isSaved() ? 'product.savedToWishlist' : 'product.removedFromWishlist'),
        );
      },
      error: (err) => {
        this.saving.set(false);
        showToast('error', apiErrorMessage(err));
      },
    });
  }
  // ---- Variant actions ----

  // Click a value: choose it, or click it again to un-choose it
  chooseOption(groupId: number, valueId: number): void {
    const current = this.selectedOptions();
    let next: Record<number, number>;

    if (current[groupId] === valueId) {
      next = { ...current };
      delete next[groupId];
    } else {
      next = { ...current, [groupId]: valueId };

      // If this combination does not exist, keep only the value just clicked
      if (!this.findVariant(next, true)) {
        next = { [groupId]: valueId };
      }
    }

    this.selectedOptions.set(next);
  }

  // The text after the option name, e.g. "M"
  chosenLabel(group: OptionGroup): string {
    const valueId = this.selectedOptions()[group.id];
    const chosen = group.values.find((value) => value.id === valueId);
    return localizedField(chosen, 'value', this.language.lang());
  }

  // True when this value would give only out-of-stock variants (with the other choices kept)
  isSoldOut(groupId: number, valueId: number): boolean {
    const test = { ...this.selectedOptions(), [groupId]: valueId };
    const matches = this.matchingVariants(test, true);
    return (
      matches.length > 0 &&
      matches.every((variant) => variant.stock_status === 'out_of_stock')
    );
  }

  // Active variants that have all the chosen options.
  // partial = true: not every option type has to be chosen yet.
  private matchingVariants(
    chosen: Record<number, number>,
    partial: boolean,
  ): ProductVariant[] {
    const groups = this.optionGroups();
    const entries = partial
      ? Object.entries(chosen).map(
          ([groupId, valueId]) => [Number(groupId), valueId] as const,
        )
      : groups.map((group) => [group.id, chosen[group.id]] as const);

    return (this.product()?.variants ?? []).filter(
      (variant) =>
        variant.is_active !== false &&
        entries.every(([groupId, valueId]) =>
          variant.options.some(
            (option) =>
              option.attribute_id === groupId && option.value_id === valueId,
          ),
        ),
    );
  }

  private findVariant(
    chosen: Record<number, number>,
    partial = false,
  ): ProductVariant | null {
    return this.matchingVariants(chosen, partial)[0] ?? null;
  }
}

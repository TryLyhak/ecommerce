import {
  Component,
  HostListener,
  computed,
  inject,
  signal,
} from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { toKHRPipe } from '../custom-pipe/to-khr-pipe';
import { CartStore } from '../services/cart-store.service';
import { WishlistStore } from '../services/wishlist-store.service';
import { AuthService } from '../services/auth.service';
import { showToast } from '../utils/toast';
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


// One picture of the gallery
interface GalleryImage {
  url: string;
  alt: string;
}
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

  // Signals: the template updates automatically when they change
  product = signal<Product | null>(null);
  related = signal<Product[]>([]);
  loading = signal(true);
  notFound = signal(false);

  // ---- Gallery ----
  selectedIndex = signal(0); // which picture is shown
  zoomOrigin = signal('50% 50%'); // where the zoom is centered (follows the mouse)
  zooming = signal(false); // true while the mouse is over the picture
  lightboxOpen = signal(false); // the full-screen viewer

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

  // The picture that is shown right now
  currentImage = computed(() => this.gallery()[this.selectedIndex()] ?? null);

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

        // A new product starts at its first picture
        this.selectedIndex.set(0);
        this.zooming.set(false);
        this.lightboxOpen.set(false);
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
  toggleWishlist(): void {
    const product = this.product();
    if (!product) {
      return;
    }

    // Visitors need an account, because the wishlist is stored in the database
    if (!this.auth.isLoggedIn()) {
      showToast('error', translate('product.signInToSave'));
      this.router.navigateByUrl('/login');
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

  // ---- Gallery actions ----

  selectImage(index: number): void {
    this.selectedIndex.set(index);
  }

  // Move the zoom to the spot under the mouse (as a percentage of the picture)
  onMouseMove(event: MouseEvent): void {
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;

    this.zoomOrigin.set(`${x}% ${y}%`);
    this.zooming.set(true);
  }

  openLightbox(): void {
    if (this.currentImage()) {
      this.zooming.set(false);
      this.lightboxOpen.set(true);
    }
  }

  closeLightbox(): void {
    this.lightboxOpen.set(false);
  }

  // Go to the next (+1) or previous (-1) picture, and wrap around at the ends
  step(direction: number): void {
    const total = this.gallery().length;
    if (total < 2) {
      return;
    }
    this.selectedIndex.update((index) => (index + direction + total) % total);
  }

  // Keyboard: Esc closes the viewer, the arrow keys change the picture
  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.lightboxOpen()) {
      return;
    }

    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowRight') {
      this.step(1);
    } else if (event.key === 'ArrowLeft') {
      this.step(-1);
    }
  }
}

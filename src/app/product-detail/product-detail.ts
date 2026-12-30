import {
  Component,
  DestroyRef,
  ElementRef,
  computed,
  effect,
  inject,
  signal,
  viewChild,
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
import { DeliveryService } from '../services/delivery.service';
import { DeliveryZone } from '../models/address.model';
import { ProductSpec } from '../models/product.model';
import { PickerOption } from '../ui/picker-option';
import { SizePicker } from '../ui/size-picker/size-picker';
import { ColourPicker } from '../ui/colour-picker/colour-picker';
import { BreadcrumbItem, Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { EmptyState } from '../ui/empty-state/empty-state';
import { PluralKeyPipe } from '../pipes/plural-key.pipe';
import { LoadError } from '../ui/load-error/load-error';
import { focusMainHeading } from '../utils/focus-main-heading';
import { EMPTY, Subject, catchError, finalize, switchMap, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { scrollBehavior } from '../utils/motion';

// One option group as the shared pickers show it
interface PickerGroup {
  id: number;
  kind: 'colour' | 'size'; // colours get round swatches; every other option gets boxes
  label: string; // "Size", already in the page language
  name: string; // the radio group name, unique on the page
  value: string | null; // the chosen value id
  options: PickerOption[];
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
    LoadError,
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
    SizePicker,
    ColourPicker,
    Breadcrumbs,
    EmptyState,
    PluralKeyPipe,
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
  private recentlyViewedStore = inject(RecentlyViewedStore);
  private compare = inject(CompareStore);
  private deliveryService = inject(DeliveryService);
  private destroyRef = inject(DestroyRef);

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
  notFound = signal(false); // only for a 404 (unknown or draft product)
  loadError = signal(false); // any other failure: the shared "Try again" block
  retried = signal(false); // "Try again" was pressed (for the keyboard focus)
  adding = signal(false); // Add to cart is running (a double-click adds once)
  // The slug to load; switchMap drops the answer of an older one (quick clicks on related products)
  private productRequests = new Subject<string>();
  private lastSlug = '';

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
  // Sold in options, but every option is switched off: there is nothing to choose or to buy
  private noOptionsLeft = computed(() => !!this.product()?.has_variants && this.optionGroups().length === 0);
  shownStock = computed(() =>
    this.noOptionsLeft()
      ? 'out_of_stock'
      : (this.selectedVariant()?.stock_status ?? this.product()?.stock_status ?? 'out_of_stock'),
  );

  // ---- Quantity: 1 to 20, the same limit the cart and the server use ----
  readonly maxQuantity = CartStore.MAX_PER_ITEM;
  quantity = signal(1);

  setQuantity(value: number): void {
    this.quantity.set(Math.min(this.maxQuantity, Math.max(1, Math.round(value) || 1)));
  }

  // The small "-20%" pill: the same sum as on the product card
  discountPercent = computed(() => {
    const old = this.shownOldPrice();
    return this.shownOnSale() && old > 0 ? Math.round(((old - this.shownPrice()) / old) * 100) : 0;
  });

  // ---- The shared size and colour pickers ----
  // Built from optionGroups(); the rules behind them (chooseOption, isSoldOut) are unchanged.
  pickerGroups = computed<PickerGroup[]>(() => {
    const lang = this.language.lang();
    const chosen = this.selectedOptions();
    return this.optionGroups().map((group) => ({
      id: group.id,
      kind: /colou?r/i.test(group.name) ? 'colour' : 'size',
      label: localizedField(group, 'name', lang),
      name: `option-${group.id}`,
      value: chosen[group.id] ? String(chosen[group.id]) : null,
      options: group.values.map((value) => ({
        value: String(value.id),
        label: localizedField(value, 'value', lang),
        colourName: value.value, // the English name finds the swatch colour
        soldOut: this.isSoldOut(group.id, value.id),
      })),
    }));
  });

  // The options without a choice yet, for the button: "Size" or "Colour, Size"
  missingOptions = computed(() =>
    this.pickerGroups().filter((group) => !group.value).map((group) => group.label).join(', '),
  );

  // A picker reports a choice. null = the chosen value was clicked again (take it away),
  // which is what chooseOption() does when it gets the value that is already chosen.
  onPick(groupId: number, value: string | null): void {
    const current = this.selectedOptions()[groupId];
    if (value === null) {
      if (current) {
        this.chooseOption(groupId, current);
      }
      return;
    }
    if (Number(value) !== current) {
      this.chooseOption(groupId, Number(value));
    }
  }

  // ---- Specifications: the public compare address already sends them (the product address does not) ----
  specs = signal<ProductSpec[]>([]);

  // ---- Delivery: only what the real delivery settings say ----
  zones = signal<DeliveryZone[] | null>(null); // null = not known (the section then says only the general line)
  provinceCount = computed(() =>
    (this.zones() ?? []).reduce((total, zone) => total + (zone.provinces?.length ?? 0), 0),
  );

  // ---- Recently viewed: the visitor's list without this product, one row ----
  recentlyViewed = computed(() =>
    (this.recentlyViewedStore.products() ?? [])
      .filter((viewed) => viewed.id !== this.product()?.id)
      .slice(0, 5),
  );

  // The trail "Home / Products / Laptops / Asus G16"
  crumbs(home: string, products: string): BreadcrumbItem[] {
    const item = this.product();
    const lang = this.language.lang();
    const key = [home, products, lang, item?.id, item?.category?.slug].join('|');
    if (this.trail?.key !== key) {
      const items: BreadcrumbItem[] = [
        { label: home, link: '/' },
        { label: products, link: '/product-page' },
      ];
      if (item?.category) {
        items.push({
          label: localizedField(item.category, 'name', lang),
          link: ['/product-page'],
          queryParams: { category: item.category.slug },
        });
      }
      items.push({ label: item ? localizedField(item, 'name', lang) : '' });
      this.trail = { key, items };
    }
    return this.trail.items;
  }
  private trail: { key: string; items: BreadcrumbItem[] } | null = null;

  // ---- Phones: the bar with the price and "Add to cart" at the bottom of the screen ----
  // It shows only while the real "Add to cart" button is out of sight.
  private buyBox = viewChild<ElementRef<HTMLElement>>('buyBox');
  buyBarVisible = signal(false);

  constructor() {
    // Watch the real buy button: the bar shows when it has scrolled away
    effect((onCleanup) => {
      const box = this.buyBox()?.nativeElement;
      if (!box || typeof IntersectionObserver === 'undefined') {
        this.buyBarVisible.set(false);
        return;
      }
      const observer = new IntersectionObserver(([entry]) => {
        // Only below the buttons: when they are above the screen top the visitor is reading lower down
        this.buyBarVisible.set(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      });
      observer.observe(box);
      onCleanup(() => observer.disconnect());
    });

    // While the bar shows, the page keeps room under the focused element and lifts the chat button
    // (the class is read by styles.css)
    effect(() => {
      document.documentElement.classList.toggle('has-buy-bar', this.buyBarVisible());
    });
    this.destroyRef.onDestroy(() => document.documentElement.classList.remove('has-buy-bar'));

    this.productRequests
      .pipe(
        switchMap((slug) => this.fetchProduct(slug)),
        takeUntilDestroyed(),
      )
      .subscribe();

    // Tab title: the product's name in the chosen language, e.g. "Wireless Earbuds | Scott Shop"
    inject(TranslatedTitleStrategy).useDataTitle(() => {
      const product = this.product();
      return product ? (lang) => localizedField(product, 'name', lang) : null;
    });
  }

  ngOnInit(): void {
    // The delivery settings, for the Delivery section (a failure leaves only the general line)
    this.deliveryService.getZones(true).subscribe({
      next: (zones) => this.zones.set(zones.filter((zone) => zone.is_active)),
      error: () => this.zones.set(null),
    });

    // Subscribing (instead of reading once) means the page also reloads when
    // you click a related product, because the slug in the address changes
    this.route.paramMap.subscribe((params) => {
      const slug = params.get('slug');
      if (slug) {
        this.retried.set(false); // a new product, not a "Try again"
        this.loadProduct(slug);
      }
    });
  }

  private loadProduct(slug: string): void {
    this.lastSlug = slug;
    this.productRequests.next(slug);
  }

  // "Try again" after the product could not be loaded
  retryLoad(): void {
    this.retried.set(true);
    this.loadProduct(this.lastSlug);
  }

  private fetchProduct(slug: string) {
    this.loading.set(true);
    this.notFound.set(false);
    this.loadError.set(false);

    return this.catalog.getProduct(slug).pipe(
      tap((response) => {
        this.product.set(response.data);
        this.related.set(response.related);
        this.loading.set(false);
        this.recentlyViewedStore.record(response.data); // for "Recently viewed" (home page and here)
        this.recentlyViewedStore.load().subscribe();
        this.loadSpecs(response.data.id);

        // (the gallery goes back to the first picture by itself)
        this.selectedOptions.set({}); // a new product starts with no choices
        this.quantity.set(1);
        this.priceMayBeOld.set(false);

        window.scrollTo({ top: 0 });
        // After a "Try again" that worked, the button is gone: focus the product name
        if (this.retried()) {
          this.retried.set(false);
          setTimeout(() => focusMainHeading());
        }
      }),
      catchError((err) => {
        // The API answers 404 for unknown and draft products; anything else can be tried again
        this.product.set(null);
        if (err?.status === 404) {
          this.notFound.set(true);
        } else {
          this.loadError.set(true);
        }
        this.loading.set(false);
        return EMPTY; // the next product still loads
      }),
    );
  }

  private loadSpecs(productId: number): void {
    this.specs.set([]);
    this.catalog.compareProducts([productId]).subscribe({
      next: (response) => {
        // Only if the visitor is still on the same product
        if (this.product()?.id === productId) {
          this.specs.set(response.data[0]?.specs ?? []);
        }
      },
      error: () => this.specs.set([]), // no section, nothing else changes
    });
  }

  // The phone bar's button when options are still missing: go to the first picker
  goToOptions(): void {
    // The pickers are in the same order as pickerGroups()
    const missing = Math.max(0, this.pickerGroups().findIndex((group) => !group.value));
    const picker = document.querySelectorAll('.option-pickers > *')[missing];
    const first = picker?.querySelector<HTMLInputElement>('input[type=radio]:not(:disabled)');
    first?.closest('fieldset')?.scrollIntoView({ behavior: scrollBehavior(), block: 'center' });
    first?.focus({ preventScroll: true });
  }

  // True after a flash sale ended and the new price could not load: the price on the page may be old
  readonly priceMayBeOld = signal(false);

  // The flash sale just ended: ask the server for the new prices.
  // Only the product data changes; the customer's choices and picture stay.
  refreshPrices(): void {
    const product = this.product();
    if (!product) {
      return;
    }

    this.catalog.getProduct(product.slug).subscribe({
      next: (response) => {
        // Only if the visitor is still on that product (not after a click on a related one)
        if (this.product()?.slug === product.slug) {
          this.product.set(response.data);
          this.related.set(response.related);
          if (this.priceMayBeOld()) {
            this.priceMayBeOld.set(false);
            // The warning and its button are gone: focus the product name
            setTimeout(() => focusMainHeading());
          }
        }
      },
      error: (err) => {
        if (this.product()?.slug !== product.slug) {
          return;
        }
        if (err?.status === 404) {
          this.product.set(null); // the shop hid the product meanwhile
          this.notFound.set(true);
        } else {
          this.priceMayBeOld.set(true);
        }
      },
    });
  }

  addProductToCart(): void {
    const product = this.product();
    if (!product) {
      return;
    }

    if (this.adding()) {
      return;
    }
    this.adding.set(true);
    // A product with options adds the chosen variant (the button is off until one is chosen)
    this.cart.add(product, this.quantity(), this.selectedVariant()).pipe(finalize(() => this.adding.set(false))).subscribe({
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
    // The reviews sit in a closed accordion: open it first
    const details = section.closest('details');
    if (details) {
      details.open = true;
    }
    section.scrollIntoView({ behavior: scrollBehavior(), block: 'start' }); // follows "reduce motion"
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

import { registerLocaleData } from '@angular/common';
import localeKm from '@angular/common/locales/km';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject, of } from 'rxjs';
import Swal from 'sweetalert2';
import { translocoTesting } from '../../testing/transloco-testing';
import en from '../../../public/i18n/en.json';
import adminEn from '../../../public/i18n/admin/en.json';
import { DeliveryZone } from '../models/address.model';
import { AdminFlashSale, FlashSaleInput } from '../models/admin-flash-sale.model';
import { AdminOrder } from '../models/admin-order.model';
import { AdminProduct } from '../models/admin-product.model';
import { AdminDeliveryService } from '../services/admin-delivery.service';
import { AdminFlashSaleService } from '../services/admin-flash-sale.service';
import { AdminOrderService } from '../services/admin-order.service';
import { AdminProductService } from '../services/admin-product.service';
import { AuthService } from '../services/auth.service';
import { LanguageService } from '../services/language.service';
import { AdminDelivery } from './admin-delivery/admin-delivery';
import { AdminFlashSales } from './admin-flash-sales/admin-flash-sales';
import { AdminOrderDetail } from './admin-order-detail/admin-order-detail';

// The admin pages show Khmer names (English when there is none) and translate the system's own notes.
// The texts come from translocoTesting() (English); the language of the NAMES comes from this fake.
const languageIs = (lang: 'en' | 'km') => ({ provide: LanguageService, useValue: { lang: signal(lang) } });

// Dates on the page are written in Khmer too (the app registers this in main.ts)
registerLocaleData(localeKm, 'km');

const pageText = (element: HTMLElement) => element.textContent?.replace(/\s+/g, ' ') ?? '';

describe('Khmer names in the admin', () => {
  afterEach(() => Swal.close());

  describe('order page', () => {
    const order = {
      id: 3,
      order_number: 'SS-20261213-AAAAAA',
      status: 'confirmed',
      payment_method: 'khqr',
      payment_status: 'paid',
      subtotal: 20,
      delivery_fee: 1.5,
      discount_total: 0,
      coupon_code: null,
      loyalty_points_used: 0,
      loyalty_discount: 0,
      total: 21.5,
      allowed_next_statuses: [],
      can_record_cod_payment: false,
      refund_plan: null,
      shipping: { name: 'QA', phone: '012', province: 'Kandal', district: null, address_line: 'St 1', zone: 'Provinces', zone_km: 'ខេត្ត' },
      customer_note: null,
      created_at: '2026-12-13T03:00:00Z',
      items: [],
      status_history: [
        { from_status: null, to_status: 'pending', note_key: 'placed', note: null, changed_by: null, created_at: '2026-12-13T03:00:00Z' },
        { from_status: 'pending', to_status: 'confirmed', note_key: null, note: 'Called the customer', changed_by: 'Dara', created_at: '2026-12-13T04:00:00Z' },
      ],
      payments: [
        {
          id: 7, method: 'khqr', status: 'paid', amount: 21.5, is_sandbox: true, provider_reference: 'SBX-1',
          paid_at: '2026-12-13T03:00:00Z', confirmed_by: null, note: null, gateway: 'simulated',
          refund_channel: 'simulated', flag: null, can_refund: false, refund: null,
        },
      ],
    } as unknown as AdminOrder;

    const render = (lang: 'en' | 'km') => {
      TestBed.configureTestingModule({
        imports: [AdminOrderDetail, translocoTesting()],
        providers: [
          provideRouter([]),
          languageIs(lang),
          { provide: ActivatedRoute, useValue: { paramMap: new BehaviorSubject(convertToParamMap({ id: '3' })) } },
          { provide: AdminOrderService, useValue: { get: () => of(order) } },
          { provide: AuthService, useValue: { hasPermission: () => true, user: signal(null) } },
        ],
      });
      const fixture = TestBed.createComponent(AdminOrderDetail);
      fixture.detectChanges();
      return pageText(fixture.nativeElement);
    };

    it('translates the system note, keeps the staff note and tags test payments from the texts', () => {
      const text = render('en');

      expect(text).toContain(en.orders.timelineNote.placed);
      expect(text).toContain('Called the customer');
      expect(text).toContain(adminEn.payments.sandbox);
      expect(text).toContain('Provinces'); // the zone in English
    });

    it('shows the Khmer zone name when the admin is in Khmer', () => {
      expect(render('km')).toContain('ខេត្ត');
    });
  });

  describe('delivery page', () => {
    const zone: DeliveryZone = { id: 1, name: 'Provinces', name_km: 'ខេត្ត', fee: 2, free_delivery_min: null, is_active: true, provinces: ['Kandal'] };

    const titles = (lang: 'en' | 'km') => {
      TestBed.configureTestingModule({
        imports: [AdminDelivery, translocoTesting()],
        providers: [languageIs(lang), { provide: AdminDeliveryService, useValue: { list: () => of([zone]) } }],
      });
      const fixture = TestBed.createComponent(AdminDelivery);
      fixture.detectChanges();
      const card = (fixture.nativeElement as HTMLElement).querySelector('.zone-top')!;
      return [card.querySelector('h2')?.textContent?.trim(), card.querySelector('small')?.textContent?.trim()];
    };

    it('puts the name in the page language first and the other one under it', () => {
      expect(titles('en')).toEqual(['Provinces', 'ខេត្ត']);
      TestBed.resetTestingModule();
      expect(titles('km')).toEqual(['ខេត្ត', 'Provinces']);
    });
  });

  describe('flash sales form', () => {
    const product = { id: 5, name: 'Lamp', name_km: 'ចង្កៀង', sku: 'LMP', price: 10, has_variants: false } as AdminProduct;

    const render = (lang: 'en' | 'km') => {
      const sent: FlashSaleInput[] = [];
      TestBed.configureTestingModule({
        imports: [AdminFlashSales, translocoTesting()],
        providers: [
          provideRouter([]), // the list reads its filters from the address
          languageIs(lang),
          {
            provide: AdminFlashSaleService,
            useValue: {
              list: () => of({ data: [], meta: { last_page: 1, total: 0 } }),
              create: (input: FlashSaleInput) => {
                sent.push(input);
                return of({} as AdminFlashSale);
              },
            },
          },
          { provide: AdminProductService, useValue: {} },
        ],
      });
      const fixture = TestBed.createComponent(AdminFlashSales);
      fixture.detectChanges();
      const page = fixture.componentInstance;
      page.openForm();
      page.addProduct(product);
      page.form.patchValue({ name: 'Weekend Sale', starts_at: '2026-12-12T00:00', ends_at: '2026-12-13T00:00' });
      page.lines.at(0).controls.discount_value.setValue(10);
      fixture.detectChanges();
      return { fixture, page, sent };
    };

    it('sends the Khmer name, or null when it is left empty', () => {
      const { page, sent } = render('en');

      page.form.controls.name_km.setValue('   ');
      page.save();
      page.openForm();
      page.addProduct(product);
      page.form.patchValue({ name: 'Weekend Sale', name_km: ' លក់ពិសេស ', starts_at: '2026-12-12T00:00', ends_at: '2026-12-13T00:00' });
      page.lines.at(0).controls.discount_value.setValue(10);
      page.save();

      expect(sent.map((input) => input.name_km)).toEqual([null, 'លក់ពិសេស']);
    });

    it('shows the Khmer product name in the lines when the admin is in Khmer', () => {
      expect(pageText(render('km').fixture.nativeElement)).toContain('ចង្កៀង');
      TestBed.resetTestingModule();
      const english = pageText(render('en').fixture.nativeElement);
      expect(english).toContain('Lamp');
      expect(english).not.toContain('ចង្កៀង');
    });
  });
});

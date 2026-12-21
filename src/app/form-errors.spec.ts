import { signal } from '@angular/core';
import { of } from 'rxjs';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { translocoTesting } from '../testing/transloco-testing';
import { Addresses } from './addresses/addresses';
import { AdminProductForm } from './admin/admin-product-form/admin-product-form';
import { Login } from './login/login';
import { Register } from './register/register';
import { AddressService } from './services/address.service';
import { AdminProductService } from './services/admin-product.service';
import { AdminStockService } from './services/admin-stock.service';
import { AuthService } from './services/auth.service';
import { CatalogService } from './services/catalog.service';
import { DeliveryService } from './services/delivery.service';
import { CartStore } from './services/cart-store.service';
import { LanguageService } from './services/language.service';
import { PostSignIn } from './services/post-sign-in.service';

/** Sends an empty form and checks focus + aria on the real screens */
describe('form errors on real screens', () => {
  const describedText = (input: HTMLElement) =>
    (input.getAttribute('aria-describedby') ?? '')
      .split(' ')
      .filter(Boolean)
      .map((id) => document.getElementById(id)?.textContent?.trim() ?? '(missing)');

  async function sendEmpty<T>(fixture: ComponentFixture<T>): Promise<HTMLElement> {
    const page: HTMLElement = fixture.nativeElement;
    document.body.appendChild(page);
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    return page;
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { user: signal(null), hasPermission: () => true } },
        { provide: AddressService, useValue: { list: () => of([]) } },
        { provide: DeliveryService, useValue: { getProvinces: () => of(['Phnom Penh']) } },
        { provide: CatalogService, useValue: { getCategories: () => of([]) } },
        { provide: AdminProductService, useValue: {} },
        { provide: AdminStockService, useValue: {} },
        { provide: CartStore, useValue: {} },
        { provide: PostSignIn, useValue: {} },
        { provide: LanguageService, useValue: { lang: signal('en') } },
      ],
    });
  });

  it('login: focuses the email field and links its message', async () => {
    const fixture = TestBed.createComponent(Login);
    const page = await sendEmpty(fixture);
    const email = page.querySelector<HTMLElement>('input[formControlName="email"]')!;
    const password = page.querySelector<HTMLElement>('input[formControlName="password"]')!;

    expect(document.activeElement).toBe(email);
    expect(email.getAttribute('aria-invalid')).toBe('true');
    expect(describedText(email).length).toBe(1);
    expect(describedText(password).length).toBe(1);
    expect(describedText(email)[0]).not.toBe(describedText(password)[0]);
    page.remove();
  });

  it('register: focuses the name field; the confirm field gets the mismatch message', async () => {
    const fixture = TestBed.createComponent(Register);
    fixture.componentInstance.form.patchValue({ password: 'Abcdefg1!', password_confirmation: 'other' });
    const page = await sendEmpty(fixture);
    const name = page.querySelector<HTMLElement>('input[formControlName="name"]')!;
    const confirm = page.querySelector<HTMLElement>('input[formControlName="password_confirmation"]')!;

    expect(document.activeElement).toBe(name);
    expect(confirm.getAttribute('aria-invalid')).toBe('true');
    expect(describedText(confirm).length).toBe(1);
    page.remove();
  });

  // Every wrong field must point to a real message, and the focus must be on the first one
  function expectFirstErrorFocused(page: HTMLElement): void {
    const wrong = Array.from(page.querySelectorAll<HTMLElement>('form [aria-invalid="true"]'));
    expect(wrong.length).toBeGreaterThan(0);
    expect(document.activeElement).toBe(wrong[0]);
    for (const input of wrong) {
      const texts = describedText(input);
      expect(texts.length).withContext(input.getAttribute('formControlName') ?? '').toBeGreaterThan(0);
      expect(texts).not.toContain('(missing)');
    }
  }

  it('address form: focuses the first wrong field and every wrong field has its message', async () => {
    const fixture = TestBed.createComponent(Addresses);
    fixture.detectChanges();
    fixture.componentInstance.openAdd();
    const page = await sendEmpty(fixture);
    expectFirstErrorFocused(page);
    expect(document.activeElement?.getAttribute('formControlName')).toBe('label');
    page.remove();
  });

  it('admin product form: focuses the name field and links every message', async () => {
    const fixture = TestBed.createComponent(AdminProductForm);
    const page = await sendEmpty(fixture);
    expectFirstErrorFocused(page);
    expect(document.activeElement?.getAttribute('formControlName')).toBe('name');
    page.remove();
  });
});

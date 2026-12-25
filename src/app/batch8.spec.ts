import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Subject, of } from 'rxjs';
import { translocoTesting } from '../testing/transloco-testing';
import { Addresses } from './addresses/addresses';
import { AddressService } from './services/address.service';
import { DeliveryService } from './services/delivery.service';

// Batch 8, item 2: the address line has the database limit (255) with its own "too long"
// message under the field and in the error list (like phone and district).
describe('Address form: the address line', () => {
  const summaryLinks = (page: HTMLElement) =>
    Array.from(page.querySelectorAll('.error-summary a')).map((link) => link.getAttribute('href'));
  const summaryTexts = (page: HTMLElement) =>
    Array.from(page.querySelectorAll('.error-summary a')).map((link) => link.textContent?.trim());
  const messageUnder = (page: HTMLElement, id: string) =>
    (page.querySelector(`#${id}`)!.getAttribute('aria-describedby') ?? '')
      .split(' ')
      .filter(Boolean)
      .map((describedBy) => document.getElementById(describedBy)?.textContent?.trim());

  // Opens the add form, fills it with this address line and presses Save (nothing is sent)
  const submitWithStreet = async (street: string) => {
    TestBed.configureTestingModule({
      imports: [Addresses, translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AddressService, useValue: { list: () => of([]), create: jasmine.createSpy('create').and.returnValue(new Subject()) } },
        { provide: DeliveryService, useValue: { getProvinces: () => of(['Phnom Penh']) } },
      ],
    });
    const fixture = TestBed.createComponent(Addresses);
    const page = fixture.nativeElement as HTMLElement;
    document.body.appendChild(page);
    pages.push(page);
    fixture.detectChanges();
    fixture.componentInstance.openAdd();
    fixture.componentInstance.form.patchValue({
      label: 'QA Home',
      recipient_name: 'QA Customer',
      phone: '012 345 678',
      province: 'Phnom Penh',
      district: '',
      address_line: street,
    });
    fixture.detectChanges();
    page.querySelector<HTMLButtonElement>('form button[type="submit"]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();
    return { page, create: TestBed.inject(AddressService).create as jasmine.Spy };
  };

  const pages: HTMLElement[] = [];
  afterEach(() => pages.splice(0).forEach((page) => page.remove()));

  it('refuses more than 255 characters with a "too long" message and links it in the error list', async () => {
    const { page, create } = await submitWithStreet('a'.repeat(256));

    expect(summaryLinks(page)).toEqual(['#address-street']);
    expect(summaryTexts(page)).toEqual(['Address must be 255 characters or fewer.']);
    expect(messageUnder(page, 'address-street')).toEqual(['Address must be 255 characters or fewer.']);
    expect(create).not.toHaveBeenCalled();
  });

  it('allows exactly 255 characters', async () => {
    const { page } = await submitWithStreet('a'.repeat(255));

    expect(summaryLinks(page)).toEqual([]);
    expect(page.querySelector('#address-street')!.getAttribute('aria-invalid')).not.toBe('true');
  });

  it('still asks for the address when it is empty (not "too long")', async () => {
    const { page } = await submitWithStreet('');

    expect(summaryTexts(page)).toEqual(['Please enter the street address.']);
    expect(messageUnder(page, 'address-street')).toEqual(['Please enter the street address.']);
  });
});

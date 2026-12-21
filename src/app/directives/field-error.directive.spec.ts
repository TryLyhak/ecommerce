import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { FORM_ERRORS, FieldErrorDirective } from './field-error.directive';

/** A small form with every layout the real forms use */
@Component({
  imports: [ReactiveFormsModule, FORM_ERRORS, FieldErrorDirective],
  template: `
    <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <!-- 1. The error inside the <label> -->
      <label>
        <span>Name</span>
        <input id="name" formControlName="name" />
        @if (form.controls.name.touched && form.controls.name.invalid) {
          <small class="field-error">{{ nameError() }}</small>
        }
      </label>

      <!-- 2. The error right after the <label> -->
      <label><span>Email</span><input id="email" formControlName="email" /></label>
      @if (form.controls.email.touched && form.controls.email.invalid) {
        <p class="field-error">Enter a valid email address.</p>
      }

      <!-- 3. A hint already linked in the markup, then the error after the field -->
      <div>
        <label for="phone">Phone</label>
        <input id="phone" formControlName="phone" aria-describedby="phone-hint" />
        <small id="phone-hint">For the delivery driver.</small>
        @if (serverPhone()) {
          <small class="field-error">{{ serverPhone() }}</small>
        }
      </div>

      <!-- 4. A field without its own error must not take the next field's error -->
      <label><span>Note</span><input id="note" formControlName="note" /></label>
      <label><span>City</span><input id="city" formControlName="city" /></label>
      @if (form.controls.city.touched && form.controls.city.invalid) {
        <p class="field-error">Choose a city.</p>
      }

      <button type="submit">Send</button>
    </form>

    <!-- 5. Outside a form: the error is somewhere else and named by its id -->
    <input id="coupon" appFieldError="coupon-error" />
    <div class="other-place">
      @if (couponError()) {
        <small id="coupon-error" class="coupon-error">{{ couponError() }}</small>
      }
    </div>
  `,
})
class TestForm {
  form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: Validators.required }),
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    phone: new FormControl('', { nonNullable: true }),
    note: new FormControl('', { nonNullable: true }),
    city: new FormControl('', { nonNullable: true, validators: Validators.required }),
  });
  nameError = signal('Please enter your name.');
  serverPhone = signal('');
  couponError = signal('');
  sent = 0;

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.sent++;
  }
}

describe('FieldErrorDirective and FocusFirstErrorDirective', () => {
  let fixture: ComponentFixture<TestForm>;
  let page: HTMLElement;

  const field = (id: string) => page.querySelector<HTMLElement>(`#${id}`)!;
  // The texts a screen reader reads as the field's description
  const description = (id: string) =>
    (field(id).getAttribute('aria-describedby') ?? '')
      .split(' ')
      .filter(Boolean)
      .map((linked) => document.getElementById(linked)?.textContent?.trim() ?? `(missing #${linked})`);

  const submit = async () => {
    page.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
  };

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [TestForm] });
    fixture = TestBed.createComponent(TestForm);
    page = fixture.nativeElement;
    document.body.appendChild(page); // focus() only works on elements in the page
    fixture.detectChanges();
  });

  afterEach(() => page.remove());

  it('marks nothing before the form is sent', () => {
    for (const id of ['name', 'email', 'note', 'city', 'coupon']) {
      expect(field(id).hasAttribute('aria-invalid')).withContext(id).toBeFalse();
      expect(field(id).hasAttribute('aria-describedby')).withContext(id).toBeFalse();
    }
    expect(description('phone')).toEqual(['For the delivery driver.']);
  });

  it('on submit: marks each wrong field, links its own message and focuses the first one', async () => {
    await submit();

    expect(field('name').getAttribute('aria-invalid')).toBe('true');
    expect(description('name')).toEqual(['Please enter your name.']);
    expect(description('email')).toEqual(['Enter a valid email address.']);
    expect(description('city')).toEqual(['Choose a city.']);
    // "Note" has no error: it must not borrow the City message
    expect(field('note').hasAttribute('aria-invalid')).toBeFalse();
    expect(field('note').hasAttribute('aria-describedby')).toBeFalse();

    expect(document.activeElement).toBe(field('name'));
    expect(fixture.componentInstance.sent).toBe(0);
  });

  it('focuses the first wrong field from the top, not the first field', async () => {
    fixture.componentInstance.form.controls.name.setValue('Dara');
    await submit();
    expect(document.activeElement).toBe(field('email'));
  });

  it('works with the Khmer message too (it never reads the text)', async () => {
    fixture.componentInstance.nameError.set('សូមបញ្ចូលឈ្មោះរបស់អ្នក។');
    await submit();
    expect(description('name')).toEqual(['សូមបញ្ចូលឈ្មោះរបស់អ្នក។']);
  });

  it('keeps the hint and adds a server message after it', () => {
    fixture.componentInstance.serverPhone.set('The phone number is not valid.');
    fixture.detectChanges();
    expect(description('phone')).toEqual(['For the delivery driver.', 'The phone number is not valid.']);
    expect(field('phone').getAttribute('aria-invalid')).toBe('true');

    fixture.componentInstance.serverPhone.set('');
    fixture.detectChanges();
    expect(description('phone')).toEqual(['For the delivery driver.']);
    expect(field('phone').hasAttribute('aria-invalid')).toBeFalse();
  });

  it('clears the marks when the field is fixed', async () => {
    await submit();
    fixture.componentInstance.form.controls.name.setValue('Dara');
    fixture.detectChanges();
    expect(field('name').hasAttribute('aria-invalid')).toBeFalse();
    expect(field('name').hasAttribute('aria-describedby')).toBeFalse();
  });

  it('does not move the focus when the form is valid', async () => {
    const form = fixture.componentInstance.form;
    form.setValue({ name: 'Dara', email: 'dara@example.com', phone: '', note: '', city: 'Siem Reap' });
    const button = page.querySelector<HTMLButtonElement>('button[type="submit"]')!;
    button.focus();
    await submit();
    expect(fixture.componentInstance.sent).toBe(1);
    expect(document.activeElement).toBe(button);
  });

  it('links a message placed elsewhere by its id (appFieldError)', () => {
    fixture.componentInstance.couponError.set('This coupon has expired.');
    fixture.detectChanges();
    expect(field('coupon').getAttribute('aria-invalid')).toBe('true');
    expect(description('coupon')).toEqual(['This coupon has expired.']);

    fixture.componentInstance.couponError.set('');
    fixture.detectChanges();
    expect(field('coupon').hasAttribute('aria-invalid')).toBeFalse();
    expect(field('coupon').hasAttribute('aria-describedby')).toBeFalse();
  });
});

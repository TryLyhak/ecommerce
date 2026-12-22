import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideTransloco } from '@jsverse/transloco';
import { FORM_ERRORS } from '../../directives/field-error.directive';
import { FormProblems } from './form-problems';

// A small form like the admin forms: errors show under the fields after "Save"
@Component({
  imports: [ReactiveFormsModule, FORM_ERRORS, FormProblems],
  template: `
    <form [formGroup]="form" (ngSubmit)="submitted.set(true)">
      <app-form-problems />
      <label class="ui-field">
        <span>Name <span class="field-req">(required)</span></span>
        <input formControlName="name" />
        @if (submitted() && form.controls.name.invalid) {
          <small class="field-error">This field is required.</small>
        }
      </label>
      <label class="ui-field">
        <span>Brand</span>
        <input formControlName="brand" />
      </label>
      <button type="submit">Save</button>
    </form>
  `,
})
class TestForm {
  form = new FormGroup({
    name: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    brand: new FormControl('', { nonNullable: true }),
  });
  submitted = signal(false);
}

describe('FormProblems', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [TestForm],
      providers: [provideTransloco({ config: { availableLangs: ['en'], defaultLang: 'en' } })],
    });
  });

  function links(page: HTMLElement): string[] {
    return Array.from(page.querySelectorAll('.error-summary a')).map((a) => a.textContent!.trim());
  }

  it('lists nothing before the first save', async () => {
    const fixture = TestBed.createComponent(TestForm);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.error-summary')).toBeNull();
  });

  it('lists each field with an error after a failed save, named by its label, and links to it', async () => {
    const fixture = TestBed.createComponent(TestForm);
    fixture.detectChanges();
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;

    page.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(links(page)).toEqual(['Name: This field is required.']);
    const href = page.querySelector('.error-summary a')!.getAttribute('href')!;
    expect(page.querySelector(href)).toBe(page.querySelector('input[formcontrolname=name]'));
  });

  it('empties the list when the field is fixed', async () => {
    const fixture = TestBed.createComponent(TestForm);
    fixture.detectChanges();
    await fixture.whenStable();
    const page = fixture.nativeElement as HTMLElement;
    page.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    fixture.componentInstance.form.controls.name.setValue('Lamp');
    fixture.detectChanges(); // the error message goes
    await fixture.whenStable();
    fixture.detectChanges(); // the summary shows the new (empty) list

    expect(page.querySelector('.error-summary')).toBeNull();
  });
});

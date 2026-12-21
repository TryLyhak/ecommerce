import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TranslocoService, TranslocoTestingModule } from '@jsverse/transloco';
import en from '../../../public/i18n/en.json';
import km from '../../../public/i18n/km.json';
import { ProvinceNamePipe } from '../pipes/province-name.pipe';
import { provinceKey } from './province';

@Component({
  imports: [ProvinceNamePipe],
  template: `{{ name() | provinceName }}`,
})
class Host {
  name = input<string | null>(null);
}

describe('Province names', () => {
  it('makes the translation key from the saved English name', () => {
    expect(provinceKey('Siem Reap')).toBe('provinces.siem_reap');
    expect(provinceKey(' Phnom Penh ')).toBe('provinces.phnom_penh');
    expect(provinceKey('Tboung Khmum')).toBe('provinces.tboung_khmum');
  });

  it('shows the province in the chosen language, and an unknown one as it is', async () => {
    TestBed.configureTestingModule({
      imports: [
        Host,
        TranslocoTestingModule.forRoot({
          langs: { en, km },
          translocoConfig: { availableLangs: ['en', 'km'], defaultLang: 'en' },
          preloadLangs: true,
        }),
      ],
    });
    const fixture = TestBed.createComponent(Host);
    const text = () => (fixture.nativeElement as HTMLElement).textContent?.trim();

    fixture.componentRef.setInput('name', 'Siem Reap');
    fixture.detectChanges();
    expect(text()).toBe('Siem Reap');

    TestBed.inject(TranslocoService).setActiveLang('km');
    fixture.detectChanges();
    expect(text()).toBe('សៀមរាប');

    fixture.componentRef.setInput('name', 'Atlantis'); // not in the list: no raw key on screen
    fixture.detectChanges();
    expect(text()).toBe('Atlantis');

    fixture.componentRef.setInput('name', null);
    fixture.detectChanges();
    expect(text()).toBe('');
  });
});

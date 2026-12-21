import { Pipe, PipeTransform, inject } from '@angular/core';
import { TranslocoService } from '@jsverse/transloco';
import { provinceKey } from '../utils/province';

// Shows a province in the current language: {{ address.province | provinceName }}
// "Siem Reap" -> "សៀមរាប" in Khmer. A name with no translation is shown as it is.
@Pipe({
  name: 'provinceName',
  pure: false, // runs again when the language changes
})
export class ProvinceNamePipe implements PipeTransform {
  private transloco = inject(TranslocoService);

  transform(name: string | null | undefined): string {
    if (!name) {
      return '';
    }
    const key = provinceKey(name);
    const text = this.transloco.translate(key);
    return text === key ? name : text;
  }
}

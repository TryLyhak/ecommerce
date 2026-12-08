import { Pipe, PipeTransform, inject } from '@angular/core';
import { LanguageService } from '../services/language.service';

// Picks the Khmer text of a record when the language is Khmer and it exists,
// otherwise the English one. Example: {{ product | localized: 'name' }} shows name_km or name.
export function localizedField(
  record: object | null | undefined,
  field: string,
  lang: string,
): string {
  if (!record) {
    return '';
  }
  const values = record as Record<string, unknown>;
  const khmer = values[`${field}_km`];
  if (lang === 'km' && typeof khmer === 'string' && khmer.trim() !== '') {
    return khmer;
  }
  const english = values[field];
  return typeof english === 'string' ? english : '';
}

@Pipe({
  name: 'localized',
  pure: false, // runs again when the language changes
})
export class LocalizedPipe implements PipeTransform {
  private language = inject(LanguageService);

  transform(record: object | null | undefined, field = 'name'): string {
    return localizedField(record, field, this.language.lang());
  }
}

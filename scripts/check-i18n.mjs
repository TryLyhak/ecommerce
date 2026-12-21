// Checks that every translation key written in the code exists in English AND Khmer.
// Run it with: npm run check:i18n  (it also runs first in "npm test").
//
// It finds keys in two forms:
//   1. Whole keys:      'orders.title' | transloco     translate('orders.title')
//   2. Key beginnings:  ('admin.roles.' + role) | transloco
//      For these, the group ("admin.roles") must exist in both languages.
// The same-keys / no-empty-text checks live in src/app/i18n-files.spec.ts.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)); // the ng_web folder
const read = (path) => JSON.parse(readFileSync(join(root, path), 'utf8'));

// { orders: { title: '…' } } -> Map('orders' => group, 'orders.title' => text)
function flatten(texts, prefix = '', result = new Map()) {
  for (const [key, value] of Object.entries(texts)) {
    const path = prefix + key;
    result.set(path, value);
    if (value && typeof value === 'object') flatten(value, path + '.', result);
  }
  return result;
}

// The admin texts are loaded under "admin." (the Transloco scope)
const languages = {
  en: new Map([...flatten(read('public/i18n/en.json')), ...flatten(read('public/i18n/admin/en.json'), 'admin.')]),
  km: new Map([...flatten(read('public/i18n/km.json')), ...flatten(read('public/i18n/admin/km.json'), 'admin.')]),
};

function sourceFiles(folder) {
  return readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.(ts|html)$/.test(name) && !name.endsWith('.spec.ts') ? [path] : [];
  });
}

const KEY = String.raw`[a-zA-Z][\w]*(?:\.[\w]+)+`;
const patterns = {
  whole: [
    new RegExp(String.raw`'(${KEY})'\s*\|\s*(?:transloco|pluralKey)`, 'g'),
    new RegExp(String.raw`\b(?:translate|selectTranslate)\(\s*'(${KEY})'`, 'g'),
  ],
  // 'admin.roles.' + role   or   translate(`admin.audit.action.${action}`)
  // (only inside translate(): other template strings, like channel names, are not keys)
  beginning: [
    new RegExp(String.raw`'(${KEY})\.'\s*\+`, 'g'),
    new RegExp(String.raw`\b(?:translate|translateOr)\(\s*\x60(${KEY})\.\$\{`, 'g'),
  ],
};

// Quoted texts that look like keys but are not (with the reason)
const NOT_KEYS = new Set([
  'chat.conversation', // the name of a real-time event (Laravel Echo), not a text
]);

const problems = [];
let found = 0;
for (const file of sourceFiles(join(root, 'src/app'))) {
  const text = readFileSync(file, 'utf8');
  const where = relative(root, file).replaceAll('\\', '/');
  for (const [kind, list] of Object.entries(patterns)) {
    for (const pattern of list) {
      for (const match of text.matchAll(pattern)) {
        found++;
        const key = match[1];
        if (NOT_KEYS.has(key)) continue;
        for (const [language, texts] of Object.entries(languages)) {
          const value = texts.get(key);
          const ok = kind === 'whole' ? value !== undefined : value !== null && typeof value === 'object';
          if (!ok) problems.push(`${where}: "${key}"${kind === 'beginning' ? ' (group)' : ''} is missing in ${language}`);
        }
      }
    }
  }
}

// 3. Keys inside an expression, e.g. (busy() ? 'common.saving' : 'admin.specs.save') | transloco
const EXPRESSION = /\(((?:[^()]|\([^()]*\))*)\)\s*\|\s*(?:transloco|pluralKey)|\btranslate\(((?:[^()]|\([^()]*\))*)\)/g;
for (const file of sourceFiles(join(root, 'src/app'))) {
  const where = relative(root, file).replaceAll('\\', '/');
  for (const expression of readFileSync(file, 'utf8').matchAll(EXPRESSION)) {
    const inside = expression[1] ?? expression[2];
    for (const match of inside.matchAll(new RegExp(String.raw`'(${KEY})'(?!\s*\+)`, 'g'))) {
      found++;
      for (const [language, texts] of Object.entries(languages)) {
        if (!NOT_KEYS.has(match[1]) && texts.get(match[1]) === undefined) {
          problems.push(`${where}: "${match[1]}" is missing in ${language}`);
        }
      }
    }
  }
}

if (found < 500) problems.push(`Only ${found} keys found in the code: the search patterns look broken.`);
if (problems.length > 0) {
  console.error(`Translation check failed:\n- ${[...new Set(problems)].join('\n- ')}`);
  process.exit(1);
}
console.log(`Translation check passed: ${found} keys in the code, all present in English and Khmer.`);

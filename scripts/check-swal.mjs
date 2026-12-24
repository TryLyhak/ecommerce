// Checks that no pop-up (sweetalert2) or template can turn stored text into HTML (review finding SEC-1).
// Run it with: npm run check:swal  (it also runs first in "npm test").
//
// sweetalert2 reads these options as HTML: title, html, footer, the button texts, closeButtonHtml,
// iconHtml, loaderHtml, and the message of Swal.showValidationMessage(). A customer could type
// <img src=x onerror=...> as a name, and that code would run in the admin's browser.
// The rules:
//   1. Swal.fire / Swal.mixin / Swal.update never use `title` or `footer`: use `titleText` and `text`.
//   2. `html:` is built only from fixed strings ('...' + '...'). Values go in later with textContent.
//   3. Button texts never use ${...}, and a translate() placeholder in them may only be an amount
//      or a number the app formats itself (money, count, number), never a name.
//   4. closeButtonHtml, iconHtml, loaderHtml, footer, inputPlaceholder, inputOptions and progressSteps
//      are not used at all. Rules 1-4 also cover aliases (const Toast = Swal.mixin(...); Toast.fire(...)).
//      Not seen by this check: options passed as a variable (Swal.fire(options)) and Swal.fire('title').
//   5. Swal.showValidationMessage() is called only in utils/dialog-error.ts (which escapes the text).
//   6. No [innerHTML] (any letter case), .innerHTML =, insertAdjacentHTML, document.write,
//      setProperty(..., 'innerHTML') or bypassSecurityTrustHtml/Script/Style/ResourceUrl.
//      bypassSecurityTrustUrl is allowed only in the files listed below (checked by hand).
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url)); // the ng_web folder
const appDir = join(root, 'src', 'app');

// Files that may call bypassSecurityTrustUrl, and why
const trustedUrlFiles = new Map([
  ['src/app/order-detail/order-detail.ts', 'only for links that start with abamobilebank:// (the ABA app)'],
]);
const SAFE_BUTTON_PLACEHOLDERS = new Set(['money', 'count', 'number']);

function listFiles(dir, result = []) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) {
      listFiles(path, result);
    } else if (/\.(ts|html)$/.test(name) && !name.endsWith('.spec.ts')) {
      result.push(path);
    }
  }
  return result;
}

// The text between the ( and its matching ) that starts at `start` (brackets inside strings do not count)
function callArguments(source, start) {
  let depth = 1;
  let quote = null;
  let index = start;
  while (depth > 0 && index < source.length) {
    const char = source[index];
    if (quote) {
      if (char === '\\') index++;
      else if (char === quote) quote = null;
    } else if ('\'"`'.includes(char)) quote = char;
    else if ('([{'.includes(char)) depth++;
    else if (')]}'.includes(char)) depth--;
    index++;
  }
  return source.slice(start, index - 1);
}

// How deep `index` sits inside brackets of `options` (1 = a key of the options object itself)
function depthAt(options, index) {
  let depth = 0;
  let quote = null;
  for (let at = 0; at < index; at++) {
    const char = options[at];
    if (quote) {
      if (char === '\\') at++;
      else if (char === quote) quote = null;
    } else if ('\'"`'.includes(char)) quote = char;
    else if ('([{'.includes(char)) depth++;
    else if (')]}'.includes(char)) depth--;
  }
  return depth;
}

// The value of an option: everything up to the next comma that is not inside brackets or a string
function optionValue(options, start) {
  let depth = 0;
  let quote = null;
  for (let index = start; index < options.length; index++) {
    const char = options[index];
    if (quote) {
      if (char === '\\') index++;
      else if (char === quote) quote = null;
    } else if ('\'"`'.includes(char)) quote = char;
    else if ('([{'.includes(char)) depth++;
    else if (')]}'.includes(char)) {
      if (depth === 0) return options.slice(start, index).trim();
      depth--;
    } else if (char === ',' && depth === 0) return options.slice(start, index).trim();
  }
  return options.slice(start).trim();
}

const problems = [];
const lineOf = (source, index) => source.slice(0, index).split('\n').length;

for (const file of listFiles(appDir)) {
  const source = readFileSync(file, 'utf8');
  const name = relative(root, file).replaceAll('\\', '/');
  const report = (index, message) => problems.push(`${name}:${lineOf(source, index)}  ${message}`);

  // Rule 6: templates and DOM writes
  for (const match of source.matchAll(/\[innerHTML\]|\.innerHTML\s*=|\.outerHTML\s*=|insertAdjacentHTML|document\.write|setProperty\([^)]*['"]innerHTML['"]|bypassSecurityTrust(Html|Script|Style|ResourceUrl)/gi)) {
    report(match.index, `"${match[0]}" can turn text into HTML: show text with {{ }} or textContent`);
  }
  for (const match of source.matchAll(/bypassSecurityTrustUrl/g)) {
    if (!trustedUrlFiles.has(name)) {
      report(match.index, 'bypassSecurityTrustUrl is only allowed in the files listed in scripts/check-swal.mjs');
    }
  }

  if (!file.endsWith('.ts')) continue;

  // Rule 5
  for (const match of source.matchAll(/Swal\.showValidationMessage\(/g)) {
    if (name !== 'src/app/utils/dialog-error.ts') {
      report(match.index, 'use showDialogError() from utils/dialog-error (it escapes the message)');
    }
  }

  // Rules 1 to 4: the options of every Swal.fire / mixin / update
  // Also aliases such as `const Toast = Swal.mixin(...)` then `Toast.fire(...)`
  if (!/sweetalert2/.test(source)) continue;
  for (const call of source.matchAll(/\b[A-Za-z_$][\w$]*\.(fire|mixin|update)\(/g)) {
    const options = callArguments(source, call.index + call[0].length);
    const at = (offset) => call.index + call[0].length + offset;
    const topLevel = (index) => depthAt(options, index) === 1; // not inside customClass: { ... } etc.

    for (const key of options.matchAll(/(?<=^|[\n{,]\s*)(title|footer|closeButtonHtml|iconHtml|loaderHtml|inputPlaceholder|inputOptions|progressSteps)\s*(?=[:,\n}])/g)) {
      if (!topLevel(key.index)) continue;
      report(at(key.index), `"${key[1]}" is read as HTML: use titleText / text instead`);
    }

    for (const key of options.matchAll(/(?<=^|[\n{,]\s*)html\s*:/g)) {
      const value = optionValue(options, key.index + key[0].length);
      // Remove the fixed strings, then a condition that only picks between them (a ? '…' : '')
      const withoutStrings = value
        .replace(/'[^'\\\n]*'|"[^"\\\n]*"|`[^`$\\]*`/g, '')
        .replace(/[\w.]+\s*[=!]==?\s*\?/g, '?')
        .replace(/[\w.]+\s*\?/g, '?')
        .replace(/[\s+()?:]/g, '');
      if (withoutStrings !== '') {
        report(at(key.index), '"html" may only join fixed strings; put values in with textContent in didOpen');
      }
    }

    for (const key of options.matchAll(/(?<=^|[\n{,]\s*)(confirm|cancel|deny)ButtonText\s*:/g)) {
      const value = optionValue(options, key.index + key[0].length);
      // The shown text itself built with ${...} (a translation KEY built that way is fine)
      if (/^`[^`]*\$\{/.test(value)) {
        report(at(key.index), `"${key[1]}ButtonText" is read as HTML: do not build it with \${...}`);
      }
      // translate('key', { name: ... }): only amounts and numbers the app formats itself
      const params = value.match(/^translate\([^,]+,\s*\{([^}]*)\}/);
      const names = params ? params[1].split(',').map((part) => part.split(':')[0].trim()).filter(Boolean) : [];
      const unsafe = names.filter((placeholderName) => !SAFE_BUTTON_PLACEHOLDERS.has(placeholderName));
      if (unsafe.length > 0) {
        report(at(key.index), `"${key[1]}ButtonText" is read as HTML: no name placeholders (${unsafe.join(', ')})`);
      }
    }
  }
}

if (problems.length > 0) {
  console.error(`check:swal found ${problems.length} place(s) where text could become HTML:`);
  for (const problem of problems) console.error('  ' + problem);
  process.exit(1);
}
console.log('check:swal OK: no pop-up or template turns text into HTML.');

/**
 * Turns text into HTML that shows exactly that text: < > & " ' become harmless codes.
 *
 * Use it only where a library insists on HTML (for example sweetalert2's showValidationMessage).
 * For pop-up titles and texts prefer the plain-text options `titleText` and `text`,
 * and in templates Angular's {{ }} (it already shows text safely).
 */
export function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// After a page change made by a button (for example Logout), put the keyboard focus on the new
// page's main heading, so keyboard and screen-reader users start at the top of the new page
// instead of at the very top of the document.
// The page may still be loading (the home page shows its heading once the banners arrive),
// so we look again every 100 ms for up to 3 seconds; then we use <main> itself.
export function focusMainHeading(): void {
  // Where the focus is now (the page itself, or the phone menu's button after the drawer closed)
  const focusedAtStart = document.activeElement;
  let triesLeft = 30;

  const tryNow = () => {
    // The visitor moved on while the page was loading (pressed Tab, clicked a link): leave them be
    if (document.activeElement !== focusedAtStart) {
      return;
    }
    const target =
      document.querySelector<HTMLElement>('main h1') ??
      (triesLeft === 0 ? document.querySelector<HTMLElement>('main') : null);
    if (!target) {
      if (triesLeft > 0) {
        triesLeft--;
        setTimeout(tryNow, 100);
      }
      return;
    }
    target.setAttribute('tabindex', '-1'); // lets the browser focus a heading (it is not a link or field)
    target.focus();
  };

  tryNow();
}

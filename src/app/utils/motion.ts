// "Reduce motion" is switched on in the visitor's computer or phone settings
export function prefersReducedMotion(): boolean {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

// For scrollTo / scrollIntoView: a smooth scroll, or a jump when less motion is asked for
export function scrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}

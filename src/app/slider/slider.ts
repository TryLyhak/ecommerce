import { Component, ElementRef, computed, effect, inject, input, signal, untracked, viewChild } from '@angular/core';
import { Router, RouterLink, UrlTree } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { Banner } from '../models/product.model';
import { LocalizedPipe } from '../pipes/localized.pipe';

// The home page hero: one wide cream panel, the text on the left and the photo fading in on the
// right (on phones: the photo on top). It shows the banners made in the admin area; when there are
// none (or the home page could not load them) it shows our own slide.
@Component({
  selector: 'app-slider',
  imports: [RouterLink, TranslocoPipe, LocalizedPipe],
  templateUrl: './slider.html',
  styleUrl: './slider.css',
})
export class Slider {
  private router = inject(Router);

  // null = still loading (an empty box keeps the space), [] = show our own slide
  banners = input<Banner[] | null>([]);

  // ---- The carousel (it used Bootstrap's carousel script; now these few lines) ----
  // Which banner shows. The arrows and dots wrap around; there is no auto-play.
  private readonly chosen = signal(0);
  protected readonly count = computed(() => this.banners()?.length ?? 0);
  // Screen readers hear "Slide 2 of 3" after the visitor changes the slide, never on first load
  protected readonly announce = signal(false);
  // New banners (e.g. after a flash sale ends) are not the visitor's change: say nothing
  private readonly silentOnReload = effect(() => {
    this.banners();
    untracked(() => this.announce.set(false));
  });
  // The banners can reload (e.g. after a flash sale ends): if the list got shorter, start again at the first
  readonly current = computed(() => (this.chosen() < this.count() ? this.chosen() : 0));
  private readonly track = viewChild<ElementRef<HTMLElement>>('track');
  private sliding = false; // one slide at a time, like before
  private touchStartX: number | null = null;

  next(): void {
    this.goTo((this.current() + 1) % this.count(), 'next');
  }

  prev(): void {
    this.goTo((this.current() - 1 + this.count()) % this.count(), 'prev');
  }

  // A dot: slides towards the chosen banner
  show(index: number): void {
    this.goTo(index, index > this.current() ? 'next' : 'prev');
  }

  // Left / Right arrow keys while the focus is in the hero (not in a text field)
  onKeydown(event: KeyboardEvent): void {
    if (/input|textarea/i.test((event.target as HTMLElement).tagName) || this.count() < 2) {
      return;
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.prev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.next();
    }
  }

  // Phones: a swipe of 40px or more changes the banner
  onTouchStart(event: TouchEvent): void {
    this.touchStartX = event.touches[0]?.clientX ?? null;
  }

  onTouchEnd(event: TouchEvent): void {
    const start = this.touchStartX;
    this.touchStartX = null;
    const end = event.changedTouches[0]?.clientX;
    if (start === null || end === undefined || this.count() < 2 || Math.abs(end - start) <= 40) {
      return;
    }
    if (end < start) {
      this.next();
    } else {
      this.prev();
    }
  }

  // Bootstrap's slide, with Bootstrap's own CSS classes, so it looks and moves exactly as before:
  // the new slide waits beside the old one, both move together, then the new one becomes "active".
  // With "reduce motion" the CSS makes the move take no time, so it simply switches.
  private goTo(index: number, direction: 'next' | 'prev'): void {
    const items = Array.from(this.track()?.nativeElement.children ?? []) as HTMLElement[];
    const from = items[this.current()];
    const to = items[index];
    if (this.sliding || !from || !to || from === to) {
      return;
    }
    this.sliding = true;
    // Arrow keys pressed on the slide's own link: that link is about to be hidden, so the focus moves
    // to the new slide's link instead of getting lost
    const focusWasInside = from.contains(document.activeElement);
    const waiting = direction === 'next' ? 'carousel-item-next' : 'carousel-item-prev';
    const moving = direction === 'next' ? 'carousel-item-start' : 'carousel-item-end';

    to.classList.add(waiting);
    void to.offsetHeight; // let the browser place it before it starts to move
    from.classList.add(moving);
    to.classList.add(moving);

    const finish = () => {
      to.classList.remove(waiting, moving);
      to.classList.add('active');
      from.classList.remove('active', moving);
      this.chosen.set(index); // the dots follow
      this.announce.set(true);
      this.sliding = false;
      if (focusWasInside) {
        // The new slide's link, or (a banner without a link) its dot, so the focus is never lost
        const dot = this.track()?.nativeElement.parentElement?.querySelectorAll<HTMLElement>('.carousel-indicators button')[index];
        (to.querySelector<HTMLElement>('a, button') ?? dot)?.focus();
      }
    };
    const seconds = parseFloat(getComputedStyle(from).transitionDuration) || 0;
    if (seconds === 0) {
      finish();
      return;
    }
    let done = false;
    const once = (event?: Event) => {
      // Only the slide's own move counts, not a hover colour change on a button inside it
      if (event && event.target !== from) {
        return;
      }
      if (!done) {
        done = true;
        finish();
      }
    };
    from.addEventListener('transitionend', once);
    setTimeout(() => {
      from.removeEventListener('transitionend', once);
      once();
    }, seconds * 1000 + 5); // in case transitionend never comes
  }

  // A banner picture that cannot load (the file is missing): hide it, so the panel stays plain
  // instead of showing the browser's broken-picture box. The title and badges are unchanged.
  hidePicture(event: Event): void {
    (event.target as HTMLImageElement).hidden = true;
  }

  // "/product-page?category=phones" -> a link inside the shop. The server only accepts links
  // that start with one "/", and this check stays here too: anything else gets no link.
  linkFor(banner: Banner): UrlTree | null {
    const link = banner.link_url;
    if (!link || !link.startsWith('/') || link.startsWith('//') || link.startsWith('/\\')) {
      return null;
    }
    return this.router.parseUrl(link);
  }
}

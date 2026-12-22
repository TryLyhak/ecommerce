import { Component, inject, input } from '@angular/core';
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

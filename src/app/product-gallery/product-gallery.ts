import { Component, HostListener, computed, effect, input, signal, untracked } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';

// One picture of the gallery
export interface GalleryImage {
  url: string;
  alt: string;
}

// The product pictures on the product page: the big picture (move the mouse to zoom,
// click to open the full-screen viewer), the thumbnails, and the viewer itself
// (Esc closes it, the arrow keys change the picture).
@Component({
  selector: 'app-product-gallery',
  imports: [TranslocoPipe],
  templateUrl: './product-gallery.html',
  styleUrl: './product-gallery.css',
})
export class ProductGallery {
  // The pictures, main one first (the product page decides the order and the alt texts)
  readonly images = input.required<GalleryImage[]>();
  readonly category = input(''); // shown as a badge on the picture
  readonly onSale = input(false); // shows the "On sale" badge

  readonly selectedIndex = signal(0); // which picture is shown
  readonly zoomOrigin = signal('50% 50%'); // where the zoom is centered (follows the mouse)
  readonly zooming = signal(false); // true while the mouse is over the picture
  readonly lightboxOpen = signal(false); // the full-screen viewer

  // The picture that is shown right now
  readonly currentImage = computed(() => this.images()[this.selectedIndex()] ?? null);

  // Only the addresses: a new language changes the alt texts but must not reset the gallery
  private readonly imageUrls = computed(() => this.images().map((image) => image.url).join('|'));

  constructor() {
    // Another product (other pictures): start again at its first picture
    effect(() => {
      this.imageUrls();
      untracked(() => {
        this.selectedIndex.set(0);
        this.zooming.set(false);
        this.lightboxOpen.set(false);
      });
    });
  }

  selectImage(index: number): void {
    this.selectedIndex.set(index);
  }

  // Move the zoom to the spot under the mouse (as a percentage of the picture)
  onMouseMove(event: MouseEvent): void {
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 100;
    const y = ((event.clientY - box.top) / box.height) * 100;

    this.zoomOrigin.set(`${x}% ${y}%`);
    this.zooming.set(true);
  }

  openLightbox(): void {
    if (this.currentImage()) {
      this.zooming.set(false);
      this.lightboxOpen.set(true);
    }
  }

  closeLightbox(): void {
    this.lightboxOpen.set(false);
  }

  // Go to the next (+1) or previous (-1) picture, and wrap around at the ends
  step(direction: number): void {
    const total = this.images().length;
    if (total < 2) {
      return;
    }
    this.selectedIndex.update((index) => (index + direction + total) % total);
  }

  // Keyboard: Esc closes the viewer, the arrow keys change the picture
  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (!this.lightboxOpen()) {
      return;
    }

    if (event.key === 'Escape') {
      this.closeLightbox();
    } else if (event.key === 'ArrowRight') {
      this.step(1);
    } else if (event.key === 'ArrowLeft') {
      this.step(-1);
    }
  }
}

import { Component, computed, effect, input, signal, untracked } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { ImageViewer } from '../image-viewer/image-viewer';

// One picture of the gallery
export interface GalleryImage {
  url: string;
  alt: string;
}

// The product pictures on the product page: the big picture (move the mouse to zoom;
// a click, a tap or Enter opens the full-screen viewer), the thumbnails, and the viewer
// (pinch and double-tap zoom live in ImageViewer).
@Component({
  selector: 'app-product-gallery',
  imports: [TranslocoPipe, ImageViewer],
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

  // Move the zoom to the spot under the mouse (as a percentage of the picture).
  // Only for a real mouse: on a phone a tap opens the viewer instead of this small zoom.
  onPointerMove(event: PointerEvent): void {
    if (event.pointerType !== 'mouse') {
      return;
    }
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
}

import { Component, ElementRef, computed, effect, input, signal, untracked, viewChild } from '@angular/core';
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

  readonly selectedIndex = signal(0); // which picture is shown
  readonly zoomOrigin = signal('50% 50%'); // where the zoom is centered (follows the mouse)
  readonly zooming = signal(false); // true while the mouse is over the picture
  readonly lightboxOpen = signal(false); // the full-screen viewer

  // The big picture that opens the viewer (focus goes back to it when the viewer closes)
  private readonly opener = viewChild<ElementRef<HTMLElement>>('opener');

  // The picture that is shown right now
  readonly currentImage = computed(() => this.images()[this.selectedIndex()] ?? null);

  // Pictures that could not load (their addresses): "no image" instead of a broken box
  private readonly broken = signal<ReadonlySet<string>>(new Set());
  readonly currentBroken = computed(() => this.broken().has(this.currentImage()?.url ?? ''));

  markBroken(url: string): void {
    this.broken.update((urls) => new Set(urls).add(url));
  }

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

  // The viewer closed (Close button, Escape or a click on the dark background):
  // give focus back to the picture that opened it
  closeLightbox(): void {
    this.lightboxOpen.set(false);
    setTimeout(() => this.opener()?.nativeElement.focus());
  }
}

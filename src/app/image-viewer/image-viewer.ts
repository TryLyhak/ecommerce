import {
  AfterViewInit,
  Component,
  DOCUMENT,
  ElementRef,
  HostListener,
  OnDestroy,
  computed,
  effect,
  inject,
  input,
  model,
  output,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import {
  BUTTON_STEP,
  DOUBLE_TAP_SCALE,
  MAX_SCALE,
  MIN_SCALE,
  NO_ZOOM,
  Point,
  Size,
  Tap,
  ZoomState,
  clampOffset,
  distanceBetween,
  isDoubleTap,
  middleOf,
  panBy,
  pinch,
  zoomAt,
} from './zoom-math';

// One picture of the viewer
export interface ViewerImage {
  url: string;
  alt: string;
}

const MOVE_TOLERANCE = 8; // px a finger may wobble and still count as a tap
const SWIPE_DISTANCE = 60; // px sideways (not zoomed) to go to the next picture

// The full-screen picture viewer of the product page.
// - Phone: pinch with two fingers or double-tap to zoom (1x to 4x), drag to move a zoomed
//   picture, swipe sideways to change the picture, tap the dark background to close.
// - Mouse: double-click or the wheel to zoom, drag to move, the + / - / reset buttons.
// - Keyboard: Esc closes, the arrows change the picture, + / - / 0 zoom.
// Built on Pointer Events (one code path for touch, mouse and pen), no library.
@Component({
  selector: 'app-image-viewer',
  imports: [TranslocoPipe],
  templateUrl: './image-viewer.html',
  styleUrl: './image-viewer.css',
})
export class ImageViewer implements AfterViewInit, OnDestroy {
  private document = inject(DOCUMENT);

  readonly images = input.required<ViewerImage[]>();
  readonly index = model(0); // which picture (shared with the gallery)
  readonly closed = output<void>();

  readonly zoom = signal<ZoomState>(NO_ZOOM);
  readonly gesturing = signal(false); // fingers down: no animation, the picture follows them
  readonly minScale = MIN_SCALE;
  readonly maxScale = MAX_SCALE;

  readonly current = computed(() => this.images()[this.index()] ?? null);
  readonly transform = computed(() => {
    const { scale, x, y } = this.zoom();
    return `translate(${x}px, ${y}px) scale(${scale})`;
  });
  readonly zoomPercent = computed(() => Math.round(this.zoom().scale * 100));

  private stage = viewChild.required<ElementRef<HTMLElement>>('stage');
  private picture = viewChild<ElementRef<HTMLImageElement>>('picture');
  private closeButton = viewChild.required<ElementRef<HTMLButtonElement>>('closeButton');

  // The fingers (or mouse) on the screen now, by pointer id
  private pointers = new Map<number, Point>();
  private dragStart: { state: ZoomState; point: Point } | null = null;
  private pinchStart: { state: ZoomState; middle: Point; distance: number } | null = null;
  private moved = false; // this touch moved or pinched: it is not a tap
  private downOnPicture = false;
  private lastTap: Tap | null = null;

  // Put back when the viewer closes
  private previousOverflow = '';
  private previousFocus: HTMLElement | null = null;

  constructor() {
    // Another picture: start it unzoomed
    effect(() => {
      this.index();
      untracked(() => this.zoom.set(NO_ZOOM));
    });

    // Stop the page behind from scrolling while the viewer is open
    this.previousFocus = this.document.activeElement as HTMLElement | null;
    this.previousOverflow = this.document.body.style.overflow;
    this.document.body.style.overflow = 'hidden';
  }

  ngAfterViewInit(): void {
    // Open as a modal: the rest of the page becomes inert (no clicks, no Tab) until it closes
    const dialog = this.dialog();
    if (dialog.isConnected && !dialog.open) {
      dialog.showModal();
    }
    this.closeButton().nativeElement.focus(); // keyboard users start inside the viewer
  }

  ngOnDestroy(): void {
    // Close the modal first: while it is open the page behind cannot take the focus back
    const dialog = this.dialog();
    if (dialog.open) {
      dialog.close();
    }
    this.document.body.style.overflow = this.previousOverflow;
    this.previousFocus?.focus?.(); // back to the picture that opened it
  }

  close(): void {
    this.closed.emit();
  }

  // The browser wants to close the dialog (Escape): let the page close it, so everything is tidied up
  onCancel(event: Event): void {
    event.preventDefault();
    this.close();
  }

  private dialog(): HTMLDialogElement {
    return this.stage().nativeElement as HTMLDialogElement;
  }

  // Tab on the last button goes back to the first one (Shift+Tab: the other way round),
  // so the focus stays in the viewer instead of leaving for the browser's address bar
  private keepFocusInside(event: KeyboardEvent): void {
    const buttons = Array.from(this.dialog().querySelectorAll<HTMLElement>('button')).filter(
      (button) => button.getClientRects().length > 0, // only the visible ones
    );
    if (buttons.length === 0) {
      return;
    }
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    const active = this.document.activeElement;
    if (event.shiftKey && (active === first || !this.dialog().contains(active))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (active === last || !this.dialog().contains(active))) {
      event.preventDefault();
      first.focus();
    }
  }

  // Next (+1) or previous (-1) picture, wrapping around at the ends
  step(direction: number): void {
    const total = this.images().length;
    if (total > 1) {
      this.index.update((index) => (index + direction + total) % total);
    }
  }

  // The + and - buttons (and keys): zoom around the middle of the screen
  zoomIn(): void {
    this.zoomTo(this.zoom().scale * BUTTON_STEP);
  }

  zoomOut(): void {
    this.zoomTo(this.zoom().scale / BUTTON_STEP);
  }

  resetZoom(): void {
    this.zoom.set(NO_ZOOM);
  }

  private zoomTo(scale: number, point: Point = { x: 0, y: 0 }): void {
    const { picture, view } = this.sizes();
    this.zoom.set(zoomAt(this.zoom(), scale, point, picture, view));
  }

  // ---------- Pointer Events (touch, mouse, pen) ----------

  onPointerDown(event: PointerEvent): void {
    if ((event.target as HTMLElement).closest('button') || (event.pointerType === 'mouse' && event.button !== 0)) {
      return; // the buttons handle their own clicks
    }
    event.preventDefault();
    try {
      this.stage().nativeElement.setPointerCapture(event.pointerId); // keep getting moves outside the picture
    } catch {
      // not a real, active pointer (can happen in tests): nothing to capture
    }

    this.pointers.set(event.pointerId, this.pointFrom(event));
    this.gesturing.set(true);

    if (this.pointers.size === 1) {
      this.moved = false;
      this.downOnPicture = event.target === this.picture()?.nativeElement;
      this.startDrag();
    } else if (this.pointers.size === 2) {
      const [a, b] = [...this.pointers.values()];
      this.pinchStart = { state: this.zoom(), middle: middleOf(a, b), distance: distanceBetween(a, b) };
      this.moved = true; // two fingers are never a tap
    }
  }

  onPointerMove(event: PointerEvent): void {
    if (!this.pointers.has(event.pointerId)) {
      return;
    }
    const point = this.pointFrom(event);
    this.pointers.set(event.pointerId, point);
    const { picture, view } = this.sizes();

    if (this.pointers.size >= 2 && this.pinchStart) {
      const [a, b] = [...this.pointers.values()];
      const start = this.pinchStart;
      this.zoom.set(pinch(start.state, start.middle, start.distance, middleOf(a, b), distanceBetween(a, b), picture, view));
    } else if (this.dragStart) {
      const dx = point.x - this.dragStart.point.x;
      const dy = point.y - this.dragStart.point.y;
      if (Math.hypot(dx, dy) > MOVE_TOLERANCE) {
        this.moved = true;
      }
      if (this.dragStart.state.scale > 1) {
        this.zoom.set(panBy(this.dragStart.state, dx, dy, picture, view));
      }
    }
  }

  onPointerUp(event: PointerEvent, cancelled = false): void {
    const point = this.pointers.get(event.pointerId);
    if (!point) {
      return;
    }
    this.pointers.delete(event.pointerId);

    if (this.pointers.size === 1) {
      // One finger of a pinch lifted: the other one goes on dragging from here
      this.pinchStart = null;
      this.startDrag();
      return;
    }
    if (this.pointers.size > 0) {
      return;
    }

    // The last finger lifted
    this.gesturing.set(false);
    this.pinchStart = null;
    const drag = this.dragStart;
    this.dragStart = null;
    if (cancelled) {
      return;
    }

    if (this.moved) {
      // Not zoomed: a long sideways swipe changes the picture
      const dx = drag ? point.x - drag.point.x : 0;
      const dy = drag ? point.y - drag.point.y : 0;
      if (drag && drag.state.scale === 1 && Math.abs(dx) > SWIPE_DISTANCE && Math.abs(dx) > Math.abs(dy)) {
        this.step(dx < 0 ? 1 : -1);
      }
      return;
    }

    this.onTap({ time: event.timeStamp, point });
  }

  // A tap: on the dark background it closes; two quick taps on the picture zoom in (or back out)
  private onTap(tap: Tap): void {
    if (!this.downOnPicture) {
      this.lastTap = null;
      this.close();
      return;
    }
    if (isDoubleTap(this.lastTap, tap)) {
      this.lastTap = null;
      if (this.zoom().scale > 1) {
        this.resetZoom();
      } else {
        this.zoomTo(DOUBLE_TAP_SCALE, tap.point);
      }
    } else {
      this.lastTap = tap;
    }
  }

  // The mouse wheel zooms around the mouse
  onWheel(event: WheelEvent): void {
    event.preventDefault();
    this.zoomTo(this.zoom().scale * (event.deltaY < 0 ? 1.25 : 0.8), this.pointFrom(event));
  }

  private startDrag(): void {
    const [point] = [...this.pointers.values()];
    this.dragStart = { state: this.zoom(), point };
  }

  // Where the pointer is, measured from the middle of the viewer
  private pointFrom(event: { clientX: number; clientY: number }): Point {
    const box = this.stage().nativeElement.getBoundingClientRect();
    return { x: event.clientX - (box.left + box.width / 2), y: event.clientY - (box.top + box.height / 2) };
  }

  // The picture's size at 1x (offsetWidth ignores the zoom transform) and the screen's size
  protected sizes(): { picture: Size; view: Size } {
    const image = this.picture()?.nativeElement;
    const stage = this.stage().nativeElement;
    return {
      picture: { width: image?.offsetWidth ?? 0, height: image?.offsetHeight ?? 0 },
      view: { width: stage.clientWidth, height: stage.clientHeight },
    };
  }

  // ---------- Keyboard and window ----------

  @HostListener('document:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Tab') {
      this.keepFocusInside(event);
      return;
    }
    const actions: Record<string, () => void> = {
      Escape: () => this.close(),
      ArrowRight: () => this.step(1),
      ArrowLeft: () => this.step(-1),
      '+': () => this.zoomIn(),
      '=': () => this.zoomIn(), // the + key without Shift
      '-': () => this.zoomOut(),
      '0': () => this.resetZoom(),
    };
    const action = actions[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  }

  // A turned phone or resized window: keep the picture inside the new drag limits
  @HostListener('window:resize')
  onResize(): void {
    const { picture, view } = this.sizes();
    this.zoom.update((state) => clampOffset(state, picture, view));
  }
}

import { TestBed } from '@angular/core/testing';
import { ComponentFixture } from '@angular/core/testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { ImageViewer } from './image-viewer';

// A 1x1 picture, so no network is needed
const pixel = 'data:image/gif;base64,R0lGODlhAQABAAAAACw=';
const images = [
  { url: pixel + '#1', alt: 'Front' },
  { url: pixel + '#2', alt: 'Side' },
  { url: pixel + '#3', alt: 'Back' },
];

describe('ImageViewer', () => {
  let fixture: ComponentFixture<ImageViewer>;
  let viewer: ImageViewer;
  let page: HTMLElement;
  let closed: number;

  beforeEach(() => {
    document.body.style.overflow = 'auto';
    TestBed.configureTestingModule({ imports: [ImageViewer, translocoTesting()] });
    fixture = TestBed.createComponent(ImageViewer);
    viewer = fixture.componentInstance;
    fixture.componentRef.setInput('images', images);
    closed = 0;
    viewer.closed.subscribe(() => closed++);
    fixture.detectChanges();
    page = fixture.nativeElement as HTMLElement;
    // Fixed sizes, so the drag limits are known: a 200x100 picture on a 400x400 screen
    spyOn<any>(viewer, 'sizes').and.returnValue({ picture: { width: 200, height: 100 }, view: { width: 400, height: 400 } });
  });

  afterEach(() => {
    fixture.destroy();
    document.body.style.overflow = '';
  });

  const picture = () => page.querySelector('.viewer-image') as HTMLImageElement;
  const stage = () => page.querySelector('.viewer') as HTMLElement;
  const key = (name: string) => document.dispatchEvent(new KeyboardEvent('keydown', { key: name }));
  const button = (label: string) => page.querySelector(`[aria-label="${label}"]`) as HTMLButtonElement;

  // A touch at (x, y) measured from the middle of the viewer
  const touch = (type: string, id: number, x: number, y: number, target: Element = picture()) => {
    const box = stage().getBoundingClientRect();
    target.dispatchEvent(
      new PointerEvent(type, {
        pointerId: id,
        pointerType: 'touch',
        clientX: box.left + box.width / 2 + x,
        clientY: box.top + box.height / 2 + y,
        bubbles: true,
        cancelable: true,
      }),
    );
  };
  const tap = (x: number, y: number, target?: Element) => {
    touch('pointerdown', 1, x, y, target);
    touch('pointerup', 1, x, y, target);
  };

  it('stops the page from scrolling while open, and gives the focus to the close button', () => {
    expect(document.body.style.overflow).toBe('hidden');
    expect(document.activeElement).toBe(button('Close'));
    fixture.destroy();
    expect(document.body.style.overflow).toBe('auto');
  });

  it('works with the keyboard: arrows change the picture, + - 0 zoom, Escape closes', () => {
    key('ArrowRight');
    fixture.detectChanges();
    expect(viewer.index()).toBe(1);
    expect(picture().alt).toBe('Side');
    key('ArrowLeft');
    key('ArrowLeft');
    expect(viewer.index()).toBe(2); // wraps around

    key('+');
    expect(viewer.zoom().scale).toBe(1.5);
    key('-');
    expect(viewer.zoom().scale).toBe(1);
    key('+');
    key('0');
    expect(viewer.zoom().scale).toBe(1);

    key('Escape');
    expect(closed).toBe(1);
  });

  it('has zoom buttons that stop at 4x and 1x, and a new picture starts unzoomed', () => {
    expect(button('Zoom out').getAttribute('aria-disabled')).toBe('true'); // switched off, but keeps the focus
    for (let i = 0; i < 5; i++) {
      button('Zoom in').click();
    }
    fixture.detectChanges();
    expect(viewer.zoom().scale).toBe(4);
    expect(button('Zoom in').getAttribute('aria-disabled')).toBe('true');
    expect(page.querySelector('.zoom-level')?.textContent).toContain('400%');
    expect(picture().style.transform).toBe('translate(0px, 0px) scale(4)');

    button('Next picture').click();
    fixture.detectChanges();
    expect(viewer.index()).toBe(1);
    expect(viewer.zoom().scale).toBe(1);
  });

  it('zooms in on a double tap where the finger is, and back out on the next one', () => {
    tap(40, 0);
    tap(42, 2);
    // 2.5x around x = 40 would move it to -60, but a 500 px wide picture on a 400 px
    // screen may only move 50 px each way
    expect(viewer.zoom()).toEqual({ scale: 2.5, x: -50, y: 0 });
    fixture.detectChanges();
    expect(picture().classList).toContain('zoomed');

    tap(-30, 10);
    tap(-30, 10);
    expect(viewer.zoom()).toEqual({ scale: 1, x: 0, y: 0 });
    expect(closed).toBe(0);
  });

  it('pinches with two fingers, up to 4x, without closing or counting as a tap', () => {
    touch('pointerdown', 1, -50, 0);
    touch('pointerdown', 2, 50, 0);
    touch('pointermove', 2, 150, 0); // twice the distance
    expect(viewer.zoom().scale).toBe(2);
    expect(viewer.gesturing()).toBeTrue();

    touch('pointermove', 2, 1000, 0); // far apart: stops at 4x
    expect(viewer.zoom().scale).toBe(4);
    touch('pointerup', 2, 1000, 0);
    touch('pointerup', 1, -50, 0);
    expect(viewer.gesturing()).toBeFalse();
    expect(viewer.zoom().scale).toBe(4);
    expect(closed).toBe(0);
  });

  it('drags a zoomed picture only as far as its edges', () => {
    key('+');
    key('+');
    key('+');
    key('+'); // 4x: a 800x400 picture on a 400x400 screen
    touch('pointerdown', 1, 0, 0);
    touch('pointermove', 1, 120, 90);
    expect(viewer.zoom()).toEqual({ scale: 4, x: 120, y: 0 }); // as high as the screen: no up/down
    touch('pointermove', 1, 900, 0);
    expect(viewer.zoom().x).toBe(200); // the left edge reached the screen edge
    touch('pointerup', 1, 900, 0);
    expect(viewer.index()).toBe(0); // a drag while zoomed is not a swipe
  });

  it('swipes sideways to the next picture when not zoomed, and a tap on the background closes', () => {
    touch('pointerdown', 1, 100, 0);
    touch('pointermove', 1, -20, 5);
    touch('pointerup', 1, -20, 5);
    expect(viewer.index()).toBe(1);
    expect(closed).toBe(0);

    tap(0, 0); // one tap on the picture: nothing
    expect(closed).toBe(0);
    tap(0, 180, stage()); // the dark background
    expect(closed).toBe(1);
  });
});

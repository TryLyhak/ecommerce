import {
  NO_ZOOM,
  clampOffset,
  clampScale,
  isDoubleTap,
  maxOffset,
  panBy,
  pinch,
  zoomAt,
} from './zoom-math';

const square = { width: 400, height: 400 }; // the screen
const wide = { width: 200, height: 100 }; // a wide picture at 1x

describe('zoom maths', () => {
  it('keeps the zoom between 1x and 4x', () => {
    expect(clampScale(0.5)).toBe(1);
    expect(clampScale(2.2)).toBe(2.2);
    expect(clampScale(9)).toBe(4);
  });

  it('lets a zoomed picture move only as far as its edges reach the screen edges', () => {
    expect(maxOffset(wide, square, 4)).toEqual({ x: 200, y: 0 }); // 800 wide, 400 high
    expect(maxOffset(wide, square, 2)).toEqual({ x: 0, y: 0 }); // still fits: cannot move
    expect(clampOffset({ scale: 4, x: 999, y: -50 }, wide, square)).toEqual({ scale: 4, x: 200, y: 0 });
    expect(clampOffset({ scale: 4, x: -999, y: 0 }, wide, square)).toEqual({ scale: 4, x: -200, y: 0 });
  });

  it('zooms around a point, keeping the spot under the finger in place', () => {
    expect(zoomAt(NO_ZOOM, 2, { x: 0, y: 0 }, square, square)).toEqual({ scale: 2, x: 0, y: 0 });

    const zoomed = zoomAt(NO_ZOOM, 2, { x: 50, y: -20 }, square, square);
    expect(zoomed).toEqual({ scale: 2, x: -50, y: 20 });
    // The picture spot under (50, -20) is the same before and after: (point - offset) / scale
    expect((50 - zoomed.x) / zoomed.scale).toBe(50);
    expect((-20 - zoomed.y) / zoomed.scale).toBe(-20);

    // Never past 4x, and the drag limits still apply
    expect(zoomAt(NO_ZOOM, 10, { x: 100, y: 0 }, wide, square)).toEqual({ scale: 4, x: -200, y: 0 });
    // Zooming back to 1x puts the picture back in the middle
    expect(zoomAt({ scale: 3, x: 120, y: -80 }, 1, { x: 30, y: 30 }, square, square)).toEqual({ scale: 1, x: 0, y: 0 });
  });

  it('moves a zoomed picture with a drag, inside the limits', () => {
    const start = { scale: 2, x: 0, y: 0 };
    expect(panBy(start, 30, -40, square, square)).toEqual({ scale: 2, x: 30, y: -40 });
    expect(panBy(start, 500, 500, square, square)).toEqual({ scale: 2, x: 200, y: 200 });
    expect(panBy(NO_ZOOM, 80, 0, square, square)).toEqual(NO_ZOOM); // not zoomed: it stays
  });

  it('pinches: the zoom follows the finger distance and the picture follows their middle', () => {
    const middle = { x: 0, y: 0 };
    expect(pinch(NO_ZOOM, middle, 100, middle, 300, square, square)).toEqual({ scale: 3, x: 0, y: 0 });
    expect(pinch(NO_ZOOM, middle, 100, middle, 1000, square, square).scale).toBe(4);
    expect(pinch({ scale: 2, x: 0, y: 0 }, middle, 100, middle, 20, square, square)).toEqual(NO_ZOOM);

    // Same distance, fingers moved 20 px right: the picture moves with them
    expect(pinch({ scale: 2, x: 0, y: 0 }, { x: 10, y: 10 }, 100, { x: 30, y: 10 }, 100, square, square)).toEqual({
      scale: 2,
      x: 20,
      y: 0,
    });
    expect(pinch(NO_ZOOM, middle, 0, middle, 50, square, square)).toEqual(NO_ZOOM); // fingers on one spot
  });

  it('knows a double tap: two taps close in time and place', () => {
    const first = { time: 1000, point: { x: 10, y: 10 } };
    expect(isDoubleTap(null, first)).toBeFalse();
    expect(isDoubleTap(first, { time: 1250, point: { x: 18, y: 4 } })).toBeTrue();
    expect(isDoubleTap(first, { time: 1400, point: { x: 10, y: 10 } })).toBeFalse(); // too slow
    expect(isDoubleTap(first, { time: 1100, point: { x: 60, y: 10 } })).toBeFalse(); // too far apart
  });
});

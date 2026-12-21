// The maths of the full-screen viewer zoom, kept in small functions so they are easy to test.
// All points are in pixels, measured from the CENTER of the viewer (0, 0 = the middle).
// The picture is drawn with: translate(x, y) scale(scale), around its own center.

export const MIN_SCALE = 1;
export const MAX_SCALE = 4;
export const DOUBLE_TAP_SCALE = 2.5; // a double tap zooms in this far
export const BUTTON_STEP = 1.5; // the + and - buttons multiply or divide by this

export interface Point {
  x: number;
  y: number;
}

export interface Size {
  width: number;
  height: number;
}

export interface ZoomState {
  scale: number;
  x: number;
  y: number;
}

export const NO_ZOOM: ZoomState = { scale: 1, x: 0, y: 0 };

// Keep the zoom between 1x and 4x
export function clampScale(scale: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
}

// How far the zoomed picture may move before an edge would come away from the screen edge.
// A picture smaller than the screen (even zoomed) cannot move at all on that side.
export function maxOffset(picture: Size, view: Size, scale: number): Point {
  return {
    x: Math.max(0, (picture.width * scale - view.width) / 2),
    y: Math.max(0, (picture.height * scale - view.height) / 2),
  };
}

// The drag limits: pull an offset back inside maxOffset
export function clampOffset(state: ZoomState, picture: Size, view: Size): ZoomState {
  const limit = maxOffset(picture, view, state.scale);
  return {
    scale: state.scale,
    x: Math.min(limit.x, Math.max(-limit.x, state.x)) || 0, // "|| 0" turns -0 into 0
    y: Math.min(limit.y, Math.max(-limit.y, state.y)) || 0,
  };
}

// Zoom to newScale while the spot under `point` stays under it (like a finger or the mouse)
export function zoomAt(state: ZoomState, newScale: number, point: Point, picture: Size, view: Size): ZoomState {
  const scale = clampScale(newScale);
  const ratio = scale / state.scale;
  return clampOffset(
    { scale, x: point.x - (point.x - state.x) * ratio, y: point.y - (point.y - state.y) * ratio },
    picture,
    view,
  );
}

// Move a zoomed picture with one finger (or the mouse) by dx, dy from where the drag started
export function panBy(start: ZoomState, dx: number, dy: number, picture: Size, view: Size): ZoomState {
  return clampOffset({ scale: start.scale, x: start.x + dx, y: start.y + dy }, picture, view);
}

// Two fingers: the zoom follows the distance between them, and the picture follows their middle point
export function pinch(
  start: ZoomState,
  startMiddle: Point,
  startDistance: number,
  middle: Point,
  distance: number,
  picture: Size,
  view: Size,
): ZoomState {
  if (startDistance <= 0) {
    return start;
  }
  const scale = clampScale((start.scale * distance) / startDistance);
  const ratio = scale / start.scale;
  return clampOffset(
    {
      scale,
      x: middle.x - (startMiddle.x - start.x) * ratio,
      y: middle.y - (startMiddle.y - start.y) * ratio,
    },
    picture,
    view,
  );
}

export function distanceBetween(a: Point, b: Point): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function middleOf(a: Point, b: Point): Point {
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
}

// One tap: when (ms) and where it happened
export interface Tap {
  time: number;
  point: Point;
}

// Two taps close together in time and place make a double tap
export function isDoubleTap(previous: Tap | null, current: Tap, maxDelay = 300, maxDistance = 30): boolean {
  return (
    previous !== null &&
    current.time - previous.time <= maxDelay &&
    distanceBetween(previous.point, current.point) <= maxDistance
  );
}

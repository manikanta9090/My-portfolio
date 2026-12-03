import type { Point, Rect, ResizeHandle, Size, SnapZone, Viewport } from './types';

export const DESKTOP_MARGIN = 12;
export const DESKTOP_TOP_INSET = 66;
export const DESKTOP_BOTTOM_INSET = 96;
export const SNAP_THRESHOLD = 28;

export function viewportRect(viewport: Viewport, margin = DESKTOP_MARGIN): Rect {
  const top = viewport.height > 520 ? DESKTOP_TOP_INSET : margin;
  const bottom = viewport.height > 520 ? DESKTOP_BOTTOM_INSET : margin;

  return {
    x: margin,
    y: top,
    w: Math.max(240, viewport.width - margin * 2),
    h: Math.max(180, viewport.height - top - bottom),
  };
}

export function normalizeRect(rect: Rect, minSize: Size): Rect {
  const w = Math.max(minSize.w, Math.min(rect.w, Math.abs(rect.w)));
  const h = Math.max(minSize.h, Math.min(rect.h, Math.abs(rect.h)));

  return {
    x: rect.x + (rect.w < 0 ? rect.w : 0),
    y: rect.y + (rect.h < 0 ? rect.h : 0),
    w,
    h,
  };
}

export function clampRect(rect: Rect, viewport: Viewport, minSize: Size): Rect {
  const maxWidth = Math.max(minSize.w, viewport.width - DESKTOP_MARGIN * 2);
  const maxHeight = Math.max(minSize.h, viewport.height - DESKTOP_TOP_INSET - DESKTOP_BOTTOM_INSET);

  const w = Math.min(Math.max(rect.w, minSize.w), maxWidth);
  const h = Math.min(Math.max(rect.h, minSize.h), maxHeight);
  const maxX = Math.max(DESKTOP_MARGIN, viewport.width - w - DESKTOP_MARGIN);
  const maxY = Math.max(DESKTOP_TOP_INSET, viewport.height - h - DESKTOP_BOTTOM_INSET);

  return {
    x: Math.min(Math.max(rect.x, DESKTOP_MARGIN), maxX),
    y: Math.min(Math.max(rect.y, DESKTOP_TOP_INSET), maxY),
    w,
    h,
  };
}

export function cascadeRect(index: number, size: Size, viewport: Viewport): Rect {
  const step = index % 6;
  const wrap = Math.floor(index / 6) % 3;
  const candidate: Rect = {
    x: DESKTOP_MARGIN + 64 + step * 28 + wrap * 18,
    y: DESKTOP_TOP_INSET + 24 + step * 22 + wrap * 16,
    w: size.w,
    h: size.h,
  };

  return clampRect(candidate, viewport, size);
}

export function centerRect(index: number, size: Size, viewport: Viewport): Rect {
  const step = index % 5;
  const offset = step * 22;
  const candidate: Rect = {
    x: (viewport.width - size.w) / 2 + offset,
    y: DESKTOP_TOP_INSET + 22 + offset * 0.55,
    w: size.w,
    h: size.h,
  };

  return clampRect(candidate, viewport, size);
}

export function snapZoneForPoint(point: Point, viewport: Viewport, threshold = SNAP_THRESHOLD): SnapZone {
  if (point.y <= threshold) return 'top';
  if (point.x <= threshold) return 'left';
  if (point.x >= viewport.width - threshold) return 'right';
  return 'none';
}

export function rectForSnap(zone: SnapZone, viewport: Viewport): Rect | null {
  if (zone === 'none') return null;

  if (zone === 'top') return viewportRect(viewport);

  const halfWidth = Math.max(240, (viewport.width - DESKTOP_MARGIN * 3) / 2);
  const full = viewportRect(viewport);

  return {
    ...full,
    x: zone === 'left' ? DESKTOP_MARGIN : viewport.width - halfWidth - DESKTOP_MARGIN,
    w: halfWidth,
  };
}

export function movedRectForHandle(base: Rect, handle: ResizeHandle, dx: number, dy: number): Rect {
  const next = { ...base };

  if (handle.includes('e')) next.w = base.w + dx;
  if (handle.includes('s')) next.h = base.h + dy;
  if (handle.includes('w')) {
    next.x = base.x + dx;
    next.w = base.w - dx;
  }
  if (handle.includes('n')) {
    next.y = base.y + dy;
    next.h = base.h - dy;
  }

  return next;
}

export function areRectsEqual(a: Rect, b: Rect): boolean {
  return a.x === b.x && a.y === b.y && a.w === b.w && a.h === b.h;
}

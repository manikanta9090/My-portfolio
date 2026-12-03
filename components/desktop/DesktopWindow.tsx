'use client';

import { motion, useReducedMotion } from 'framer-motion';
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { APP_META } from '@/lib/desktop/apps';
import {
  movedRectForHandle,
  normalizeRect,
  rectForSnap,
  snapZoneForPoint,
} from '@/lib/desktop/geometry';
import type { AppId, Point, Rect, ResizeHandle, SnapZone, WindowState } from '@/lib/desktop/types';
import { useWindowManager } from './WindowManagerProvider';
import { WindowErrorBoundary } from './WindowErrorBoundary';

const RESIZE_HANDLES: ResizeHandle[] = ['n', 's', 'e', 'w', 'nw', 'ne', 'sw', 'se'];

interface Props {
  windowState: WindowState;
  active: boolean;
  mobile: boolean;
  children: ReactNode;
}

export function DesktopWindow({ windowState, active, mobile, children }: Props) {
  const reduceMotion = useReducedMotion();
  const {
    viewport,
    focusWindow,
    closeWindow,
    minimizeWindow,
    maximizeWindow,
    toggleMaximize,
    restoreWindow,
    setWindowRect,
    setSnapPreview,
  } = useWindowManager();
  const viewportRef = useRef(viewport);
  viewportRef.current = viewport;

  const [draftRect, setDraftRect] = useState<Rect | null>(null);
  const draftRef = useRef<Rect | null>(null);
  const lastSnapZoneRef = useRef<SnapZone>('none');

  useEffect(() => {
    return () => setSnapPreview(null);
  }, [setSnapPreview]);

  const meta = APP_META[windowState.id as AppId];
  const currentRect = draftRect ?? windowState.rect;

  const frameStyle: CSSProperties = mobile
    ? {
        left: 0,
        top: 44,
        width: '100vw',
        height: 'calc(100dvh - 44px)',
        zIndex: windowState.z,
      }
    : {
        left: currentRect.x,
        top: currentRect.y,
        width: currentRect.w,
        height: currentRect.h,
        zIndex: windowState.z,
      };

  const startDrag = (event: PointerEvent<HTMLElement>) => {
    if (mobile) return;
    if (event.button !== 0) return;
    if ((event.target as HTMLElement).closest('[data-window-control="true"]')) return;

    event.preventDefault();
    focusWindow(windowState.id);
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);

    const startPoint: Point = { x: event.clientX, y: event.clientY };
    let baseRect = windowState.maximized
      ? windowState.restoreRect ?? windowState.rect
      : windowState.rect;
    let offset: Point = {
      x: startPoint.x - baseRect.x,
      y: startPoint.y - baseRect.y,
    };
    let restoredFromMaximized = !windowState.maximized;
    let moved = false;
    let snappedZone: SnapZone = 'none';
    let snapped: Rect | null = null;

    if (!windowState.maximized) {
      draftRef.current = baseRect;
      setDraftRect(baseRect);
    }

    const onMove = (moveEvent: globalThis.PointerEvent) => {
      const dx = moveEvent.clientX - startPoint.x;
      const dy = moveEvent.clientY - startPoint.y;

      if (!moved && Math.abs(dx) < 3 && Math.abs(dy) < 3) return;
      moved = true;

      if (!restoredFromMaximized) {
        baseRect = restoreWindow(windowState.id);
        offset = {
          x: startPoint.x - baseRect.x,
          y: startPoint.y - baseRect.y,
        };
        restoredFromMaximized = true;
      }

      const zone = snapZoneForPoint({ x: moveEvent.clientX, y: moveEvent.clientY }, viewportRef.current);
      snappedZone = zone;
      snapped = rectForSnap(zone, viewportRef.current);

      if (zone !== lastSnapZoneRef.current) {
        lastSnapZoneRef.current = zone;
        setSnapPreview(snapped);
      }

      const next = {
        ...baseRect,
        x: moveEvent.clientX - offset.x,
        y: moveEvent.clientY - offset.y,
      };
      draftRef.current = next;
      setDraftRect(next);
    };

    const onUp = () => {
      globalThis.window.removeEventListener('pointermove', onMove);
      globalThis.window.removeEventListener('pointerup', onUp);
      setSnapPreview(null);
      lastSnapZoneRef.current = 'none';

      if (moved && snappedZone === 'top') {
        maximizeWindow(windowState.id, baseRect);
      } else if (moved) {
        setWindowRect(windowState.id, snapped ?? draftRef.current ?? baseRect);
      }

      draftRef.current = null;
      setDraftRect(null);
    };

    globalThis.window.addEventListener('pointermove', onMove);
    globalThis.window.addEventListener('pointerup', onUp);
  };

  const handleTitlebarKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest('button')) return;

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      focusWindow(windowState.id);
      toggleMaximize(windowState.id);
      return;
    }

    const step = event.shiftKey ? 24 : 8;
    const base = windowState.maximized ? restoreWindow(windowState.id) : windowState.rect;
    const next = { ...base };
    let handled = true;

    if (event.shiftKey) {
      if (event.key === 'ArrowRight') next.w += step;
      else if (event.key === 'ArrowLeft') next.w = Math.max(meta.minSize.w, next.w - step);
      else if (event.key === 'ArrowDown') next.h += step;
      else if (event.key === 'ArrowUp') next.h = Math.max(meta.minSize.h, next.h - step);
      else handled = false;
    } else {
      if (event.key === 'ArrowRight') next.x += step;
      else if (event.key === 'ArrowLeft') next.x -= step;
      else if (event.key === 'ArrowDown') next.y += step;
      else if (event.key === 'ArrowUp') next.y -= step;
      else handled = false;
    }

    if (!handled) return;
    event.preventDefault();
    focusWindow(windowState.id);
    setWindowRect(windowState.id, next);
  };

  const startResize = (event: PointerEvent<HTMLButtonElement>, handle: ResizeHandle) => {
    if (mobile || windowState.maximized) return;
    if (event.button !== 0) return;

    event.preventDefault();
    event.stopPropagation();
    focusWindow(windowState.id);
    event.currentTarget.setPointerCapture(event.pointerId);

    const base = windowState.rect;
    const startX = event.clientX;
    const startY = event.clientY;

    draftRef.current = base;
    setDraftRect(base);

    const onMove = (moveEvent: globalThis.PointerEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;
      const next = normalizeRect(movedRectForHandle(base, handle, dx, dy), meta.minSize);
      draftRef.current = next;
      setDraftRect(next);
    };

    const onUp = () => {
      globalThis.window.removeEventListener('pointermove', onMove);
      globalThis.window.removeEventListener('pointerup', onUp);
      setWindowRect(windowState.id, draftRef.current ?? base);
      draftRef.current = null;
      setDraftRect(null);
    };

    globalThis.window.addEventListener('pointermove', onMove);
    globalThis.window.addEventListener('pointerup', onUp);
  };

  return (
    <motion.section
      role="dialog"
      aria-label={meta.title}
      aria-hidden={windowState.minimized}
      className={`mj-window ${active ? 'is-active' : ''} ${windowState.minimized ? 'is-minimized' : ''}`}
      style={frameStyle}
      onPointerDown={() => focusWindow(windowState.id)}
      initial={reduceMotion ? false : { opacity: 0, scale: 0.985, y: 10 }}
      animate={
        windowState.minimized
          ? { opacity: 0, scale: 0.96, y: 24 }
          : { opacity: 1, scale: 1, y: 0 }
      }
      transition={{ duration: reduceMotion ? 0 : 0.16, ease: 'easeOut' }}
    >
      <header
        className="mj-window__titlebar"
        tabIndex={0}
        role="group"
        aria-label={`${meta.title} window title bar. Drag to move. Arrow keys nudge, Shift plus arrows resize, Enter maximizes.`}
        onPointerDown={startDrag}
        onDoubleClick={() => !mobile && toggleMaximize(windowState.id)}
        onKeyDown={handleTitlebarKeyDown}
      >
        <div className="mj-window__identity">
          <span className="mj-window__glyph">{meta.glyph}</span>
          <div className="mj-window__titlegroup">
            <span className="mj-window__code">{meta.code}</span>
            <h2 className="mj-window__title">{meta.title}</h2>
          </div>
        </div>

        <div className="mj-window__controls" data-window-control="true">
          <button type="button" className="mj-window__control" aria-label={`Minimize ${meta.title}`} onClick={() => minimizeWindow(windowState.id)}>
            <span aria-hidden="true" />
          </button>
          <button
            type="button"
            className="mj-window__control"
            aria-label={`${windowState.maximized ? 'Restore' : 'Maximize'} ${meta.title}`}
            onClick={() => !mobile && toggleMaximize(windowState.id)}
            disabled={mobile}
          >
            <span className="mj-window__control-max" aria-hidden="true" />
          </button>
          <button type="button" className="mj-window__control mj-window__control--close" aria-label={`Close ${meta.title}`} onClick={() => closeWindow(windowState.id)}>
            <span aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="mj-window__body">
        <WindowErrorBoundary title={meta.title}>{children}</WindowErrorBoundary>
      </div>

      {!mobile &&
        RESIZE_HANDLES.map((handle) => (
          <button
            key={handle}
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            className={`mj-resize mj-resize--${handle}`}
            onPointerDown={(event) => startResize(event, handle)}
          />
        ))}
    </motion.section>
  );
}

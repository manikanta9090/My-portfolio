'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { APP_META } from '@/lib/desktop/apps';
import {
  areRectsEqual,
  cascadeRect,
  centerRect,
  clampRect,
  viewportRect,
} from '@/lib/desktop/geometry';
import {
  clearStoredRects,
  readStoredRects,
  writeStoredRects,
  type StoredRect,
} from '@/lib/desktop/storage';
import type { AppId, Rect, Viewport, WindowState } from '@/lib/desktop/types';

interface WindowManagerContextValue {
  windows: WindowState[];
  viewport: Viewport;
  snapPreview: Rect | null;
  openWindow: (id: AppId) => void;
  closeWindow: (id: AppId) => void;
  focusWindow: (id: AppId) => void;
  minimizeWindow: (id: AppId) => void;
  maximizeWindow: (id: AppId, restoreRect?: Rect) => void;
  toggleMaximize: (id: AppId) => void;
  restoreWindow: (id: AppId) => Rect;
  setWindowRect: (id: AppId, rect: Rect) => void;
  setSnapPreview: (rect: Rect | null) => void;
  resetLayout: () => void;
}

const WindowManagerContext = createContext<WindowManagerContextValue | null>(null);

const INITIAL_VIEWPORT: Viewport = { width: 1440, height: 900 };

export function WindowManagerProvider({ children }: { children: React.ReactNode }) {
  const [byId, setById] = useState<Partial<Record<AppId, WindowState>>>({});
  const [viewport, setViewport] = useState<Viewport>(INITIAL_VIEWPORT);
  const [snapPreview, setSnapPreview] = useState<Rect | null>(null);

  const byIdRef = useRef(byId);
  byIdRef.current = byId;
  const viewportRef = useRef(viewport);
  viewportRef.current = viewport;
  const zRef = useRef(10);
  const storedRectsRef = useRef<Record<string, StoredRect> | null>(null);

  if (storedRectsRef.current === null) {
    storedRectsRef.current = readStoredRects();
  }

  useEffect(() => {
    const update = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => {
    setById((previous) => {
      let changed = false;
      const next: Partial<Record<AppId, WindowState>> = { ...previous };

      for (const id of Object.keys(previous) as AppId[]) {
        const windowState = previous[id];
        if (!windowState) continue;
        const rect = clampRect(windowState.rect, viewport, APP_META[id].minSize);
        if (!areRectsEqual(rect, windowState.rect)) {
          next[id] = { ...windowState, rect };
          changed = true;
        }
      }

      return changed ? next : previous;
    });
  }, [viewport]);

  useEffect(() => {
    const rects: Record<string, StoredRect> = { ...(storedRectsRef.current ?? {}) };
    for (const [id, windowState] of Object.entries(byId)) {
      if (windowState) {
        rects[id] = { rect: windowState.rect, viewportWidth: viewportRef.current.width };
      }
    }
    storedRectsRef.current = rects;
    writeStoredRects(rects);
  }, [byId]);

  const openWindow = useCallback((id: AppId) => {
    const nextZ = ++zRef.current;
    const meta = APP_META[id];

    setById((previous) => {
      const existing = previous[id];
      if (existing) {
        return {
          ...previous,
          [id]: {
            ...existing,
            minimized: false,
            z: nextZ,
            rect: clampRect(existing.rect, viewportRef.current, meta.minSize),
          },
        };
      }

      const stored = storedRectsRef.current?.[id];
      const narrowViewport = viewportRef.current.width < 768;
      const canRestoreStoredRect =
        Boolean(stored) && (narrowViewport ? stored!.viewportWidth < 768 : stored!.viewportWidth >= 768);
      const openCount = Object.keys(previous).length;
      const rect = canRestoreStoredRect
        ? clampRect(stored!.rect, viewportRef.current, meta.minSize)
        : meta.defaultPlacement === 'center'
          ? centerRect(openCount, meta.defaultSize, viewportRef.current)
          : cascadeRect(openCount, meta.defaultSize, viewportRef.current);

      return {
        ...previous,
        [id]: {
          id,
          rect,
          z: nextZ,
          minimized: false,
          maximized: false,
        },
      };
    });
  }, []);

  const closeWindow = useCallback((id: AppId) => {
    setById((previous) => {
      const next = { ...previous };
      delete next[id];
      return next;
    });
  }, []);

  const focusWindow = useCallback((id: AppId) => {
    const nextZ = ++zRef.current;
    setById((previous) => {
      const windowState = previous[id];
      if (!windowState || windowState.minimized) return previous;
      return { ...previous, [id]: { ...windowState, z: nextZ } };
    });
  }, []);

  const minimizeWindow = useCallback((id: AppId) => {
    setById((previous) => {
      const windowState = previous[id];
      if (!windowState) return previous;
      return { ...previous, [id]: { ...windowState, minimized: true } };
    });
  }, []);

  const maximizeWindow = useCallback((id: AppId, restoreRect?: Rect) => {
    const nextZ = ++zRef.current;

    setById((previous) => {
      const windowState = previous[id];
      if (!windowState) return previous;

      const previousRect = restoreRect ?? windowState.restoreRect ?? windowState.rect;

      return {
        ...previous,
        [id]: {
          ...windowState,
          rect: viewportRect(viewportRef.current),
          restoreRect: clampRect(previousRect, viewportRef.current, APP_META[id].minSize),
          maximized: true,
          z: nextZ,
        },
      };
    });
  }, []);

  const toggleMaximize = useCallback((id: AppId) => {
    const nextZ = ++zRef.current;
    setById((previous) => {
      const windowState = previous[id];
      if (!windowState) return previous;

      if (windowState.maximized) {
        return {
          ...previous,
          [id]: {
            ...windowState,
            rect: windowState.restoreRect ?? windowState.rect,
            restoreRect: undefined,
            maximized: false,
            z: nextZ,
          },
        };
      }

      return {
        ...previous,
        [id]: {
          ...windowState,
          restoreRect: windowState.rect,
          rect: viewportRect(viewportRef.current),
          maximized: true,
          z: nextZ,
        },
      };
    });
  }, []);

  const restoreWindow = useCallback((id: AppId): Rect => {
    const current = byIdRef.current[id];
    const rect = current?.restoreRect ?? current?.rect ?? cascadeRect(0, APP_META[id].defaultSize, viewportRef.current);

    if (current) {
      setById((previous) => {
        const windowState = previous[id];
        if (!windowState) return previous;
        return {
          ...previous,
          [id]: { ...windowState, rect, restoreRect: undefined, maximized: false },
        };
      });
    }

    return rect;
  }, []);

  const setWindowRect = useCallback((id: AppId, rect: Rect) => {
    setById((previous) => {
      const windowState = previous[id];
      if (!windowState) return previous;

      const nextRect = clampRect(rect, viewportRef.current, APP_META[id].minSize);
      if (areRectsEqual(nextRect, windowState.rect) && !windowState.maximized) return previous;

      return {
        ...previous,
        [id]: {
          ...windowState,
          rect: nextRect,
          maximized: false,
          restoreRect: undefined,
        },
      };
    });
  }, []);

  const resetLayout = useCallback(() => {
    clearStoredRects();
    storedRectsRef.current = {};
    setSnapPreview(null);
    setById({});
  }, []);

  const windows = useMemo(
    () => Object.values(byId).filter((value): value is WindowState => Boolean(value)).sort((a, b) => a.z - b.z),
    [byId],
  );

  const value = useMemo<WindowManagerContextValue>(
    () => ({
      windows,
      viewport,
      snapPreview,
      openWindow,
      closeWindow,
      focusWindow,
      minimizeWindow,
      maximizeWindow,
      toggleMaximize,
      restoreWindow,
      setWindowRect,
      setSnapPreview,
      resetLayout,
    }),
    [
      windows,
      viewport,
      snapPreview,
      openWindow,
      closeWindow,
      focusWindow,
      minimizeWindow,
      maximizeWindow,
      toggleMaximize,
      restoreWindow,
      setWindowRect,
      resetLayout,
    ],
  );

  return <WindowManagerContext.Provider value={value}>{children}</WindowManagerContext.Provider>;
}

export function useWindowManager(): WindowManagerContextValue {
  const context = useContext(WindowManagerContext);
  if (!context) throw new Error('useWindowManager must be used inside WindowManagerProvider');
  return context;
}

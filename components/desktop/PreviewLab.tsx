'use client';

import { APP_IDS, APP_META } from '@/lib/desktop/apps';
import type { AppId } from '@/lib/desktop/types';
import { DesktopBackdrop } from './DesktopBackdrop';
import { ThemeSwitcher } from './ThemeSwitcher';
import { WindowLayer } from './WindowLayer';
import { PreviewContent } from './PreviewContent';
import { useWindowManager } from './WindowManagerProvider';

const FEATURED_APPS: AppId[] = ['about', 'projects', 'terminal', 'github'];

export function PreviewLab() {
  const { openWindow, windows, resetLayout, viewport } = useWindowManager();

  return (
    <main className="mj-lab">
      <DesktopBackdrop />

      <header className="mj-lab__topbar">
        <div className="mj-lab__brand">
          <span className="mj-lab__mark">MJ</span>
          <span className="mj-lab__brand-copy">
            <strong>MJ / WORKSTATION</strong>
            <span>window manager lab · phase 2</span>
          </span>
        </div>
        <div className="mj-lab__status">
          <span className="mj-status-dot" />
          {viewport.width} × {viewport.height}
        </div>
        <ThemeSwitcher compact />
      </header>

      <section className="mj-lab__panel" aria-label="Window manager controls">
        <div>
          <p className="mj-lab__kicker">Foundation preview</p>
          <h1>The desktop, without the portfolio build-out yet.</h1>
          <p className="mj-lab__intro">
            This route validates the theme system and window behavior in isolation. Application
            windows and the dock arrive in Phase 3–5.
          </p>
        </div>

        <div className="mj-lab__actions">
          {FEATURED_APPS.map((id) => (
            <button
              key={id}
              type="button"
              className="mj-lab__open"
              onClick={() => openWindow(id)}
              aria-pressed={windows.some((window) => window.id === id && !window.minimized)}
            >
              <span className="mj-lab__open-glyph">{APP_META[id].glyph}</span>
              <span>
                <strong>{APP_META[id].title}</strong>
                <small>{APP_META[id].code}</small>
              </span>
            </button>
          ))}
        </div>

        <div className="mj-lab__footer">
          <p>
            {windows.length} open · drag, resize, double-click, edge-snap
          </p>
          <button type="button" className="mj-lab__reset" onClick={resetLayout}>
            Reset layout
          </button>
        </div>
      </section>

      <WindowLayer renderContent={(id) => <PreviewContent id={id} />} />

      <p className="mj-lab__tip" aria-hidden="true">
        Drag a window title bar to the left, right, or top edge to snap. Window rectangles persist
        in localStorage.
      </p>
    </main>
  );
}

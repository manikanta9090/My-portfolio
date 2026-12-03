'use client';

import { APP_META } from '@/lib/desktop/apps';
import type { AppId } from '@/lib/desktop/types';
import { useMediaQuery } from '@/lib/desktop/useMediaQuery';
import { APP_ICONS, DOCK_APP_IDS } from './appIcons';
import { useWindowManager } from './WindowManagerProvider';

export function Dock() {
  const { windows, openWindow } = useWindowManager();
  const mobile = useMediaQuery('(max-width: 767px)');
  const visible = windows.filter((window) => !window.minimized).sort((a, b) => a.z - b.z);
  const activeId = visible[visible.length - 1]?.id;

  if (mobile && windows.some((window) => !window.minimized)) return null;

  return (
    <nav className="mj-dock" aria-label="Application dock">
      <div className="mj-dock__inner">
        {DOCK_APP_IDS.map((id: AppId) => {
          const meta = APP_META[id];
          const Icon = APP_ICONS[id];
          const open = windows.some((window) => window.id === id);
          const active = activeId === id;

          return (
            <button
              key={id}
              type="button"
              className={`mj-dock__item ${open ? 'is-open' : ''} ${active ? 'is-active' : ''}`}
              onClick={() => openWindow(id)}
              aria-label={`${meta.title}${open ? ' (open)' : ''}`}
              aria-pressed={active}
              data-app={id}
            >
              <Icon aria-hidden="true" />
              <span className="mj-dock__tooltip" role="tooltip">
                {meta.title}
              </span>
              <span className="mj-dock__indicator" aria-hidden="true" />
            </button>
          );
        })}
      </div>
    </nav>
  );
}

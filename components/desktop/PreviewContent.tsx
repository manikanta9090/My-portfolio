'use client';

import { APP_META } from '@/lib/desktop/apps';
import type { AppId } from '@/lib/desktop/types';
import { useWindowManager } from './WindowManagerProvider';

export function PreviewContent({ id }: { id: AppId }) {
  const { windows } = useWindowManager();
  const meta = APP_META[id];
  const windowState = windows.find((window) => window.id === id);

  return (
    <div className="mj-preview">
      <div className="mj-preview__eyebrow">
        <span className="mj-status-dot" />
        Phase 2 / window manager
      </div>
      <h3>{meta.title}</h3>
      <p>{meta.description}</p>

      <dl className="mj-preview__facts">
        <div>
          <dt>window</dt>
          <dd>{id}</dd>
        </div>
        <div>
          <dt>position</dt>
          <dd>
            {windowState ? `${Math.round(windowState.rect.x)}, ${Math.round(windowState.rect.y)}` : '—'}
          </dd>
        </div>
        <div>
          <dt>size</dt>
          <dd>
            {windowState ? `${Math.round(windowState.rect.w)} × ${Math.round(windowState.rect.h)}` : '—'}
          </dd>
        </div>
        <div>
          <dt>z-index</dt>
          <dd>{windowState?.z ?? '—'}</dd>
        </div>
      </dl>

      <div className="mj-preview__note">
        <strong>Interaction check</strong>
        <p>Drag the title bar. Resize from any edge or corner. Double-click the title bar to maximize. Drag to a screen edge to snap.</p>
      </div>
    </div>
  );
}

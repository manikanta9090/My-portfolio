'use client';

import { useWindowManager } from './WindowManagerProvider';
import { DesktopWindow } from './DesktopWindow';
import { APP_META } from '@/lib/desktop/apps';
import type { AppId } from '@/lib/desktop/types';
import { useMediaQuery } from '@/lib/desktop/useMediaQuery';

interface Props {
  renderContent: (id: AppId) => React.ReactNode;
  showHint?: boolean;
}

export function WindowLayer({ renderContent, showHint = true }: Props) {
  const { windows, snapPreview } = useWindowManager();
  const mobile = useMediaQuery('(max-width: 767px)');
  const visible = windows.filter((window) => !window.minimized);
  const activeId = visible.length > 0 ? visible[visible.length - 1]?.id : null;

  return (
    <>
      {windows.map((window) => (
        <DesktopWindow
          key={window.id}
          windowState={window}
          active={activeId === window.id}
          mobile={mobile}
        >
          {renderContent(window.id)}
        </DesktopWindow>
      ))}

      {snapPreview && !mobile && (
        <div
          className="mj-snap-preview"
          aria-hidden="true"
          style={{
            left: snapPreview.x,
            top: snapPreview.y,
            width: snapPreview.w,
            height: snapPreview.h,
          }}
        />
      )}

      {showHint && windows.length > 0 && !mobile && (
        <p className="mj-window-layer__hint" aria-live="polite">
          {windows.length} window{windows.length === 1 ? '' : 's'} open
          {APP_META[windows[windows.length - 1]?.id as AppId]?.title
            ? ` · ${APP_META[windows[windows.length - 1]?.id as AppId].title} focused`
            : ''}
        </p>
      )}
    </>
  );
}

'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { useMediaQuery } from '@/lib/desktop/useMediaQuery';
import { AppContent } from './AppContent';
import { AppLauncher } from './AppLauncher';
import { ContributionProvider } from './ContributionProvider';
import { DesktopBackdrop } from './DesktopBackdrop';
import { DesktopTopBar } from './DesktopTopBar';
import { Dock } from './Dock';
import { HomeDashboard } from './HomeDashboard';
import { WidgetRails } from './WidgetRails';
import { WindowLayer } from './WindowLayer';
import { useWindowManager } from './WindowManagerProvider';

function DesktopWorkspace() {
  const { openWindow } = useWindowManager();
  const isDesktop = useMediaQuery('(min-width: 1200px)');
  const bootedRef = useRef(false);
  const [launcherOpen, setLauncherOpen] = useState(false);

  useEffect(() => {
    if (!isDesktop || bootedRef.current) return;
    bootedRef.current = true;
    const timer = window.setTimeout(() => openWindow('about'), 180);
    return () => window.clearTimeout(timer);
  }, [isDesktop, openWindow]);

  const openLauncher = useCallback(() => setLauncherOpen(true), []);
  const closeLauncher = useCallback(() => setLauncherOpen(false), []);

  return (
    <main className="mj-desktop">
      <DesktopBackdrop />
      <WidgetRails />
      <HomeDashboard onOpenLauncher={openLauncher} />

      <WindowLayer renderContent={(id) => <AppContent id={id} />} showHint={false} />

      <Dock />
      <DesktopTopBar onOpenLauncher={openLauncher} />
      <AppLauncher open={launcherOpen} onClose={closeLauncher} />

      <a className="mj-skip-link" href="#mj-desktop-content">
        Skip to applications
      </a>
      <span id="mj-desktop-content" className="mj-visually-hidden">
        Use the dock or application launcher to open portfolio applications.
      </span>
    </main>
  );
}

export function Desktop() {
  return (
    <ContributionProvider>
      <DesktopWorkspace />
    </ContributionProvider>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { FiArrowUpRight, FiGithub, FiLinkedin, FiX } from 'react-icons/fi';
import { profile } from '@/data/site';
import { APP_META } from '@/lib/desktop/apps';
import { APP_ICONS, LAUNCHER_APP_IDS } from './appIcons';
import { ThemeSwitcher } from './ThemeSwitcher';
import { useWindowManager } from './WindowManagerProvider';

interface Props {
  open: boolean;
  onClose: () => void;
}

export function AppLauncher({ open, onClose }: Props) {
  const { openWindow, windows } = useWindowManager();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="mj-launcher" role="presentation" onPointerDown={onClose}>
      <section
        className="mj-launcher__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mj-launcher-title"
        onPointerDown={(event) => event.stopPropagation()}
      >
        <header className="mj-launcher__head">
          <div>
            <span className="mj-card__kicker">Application launcher</span>
            <h2 id="mj-launcher-title">Open a workspace</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="mj-launcher__close"
            onClick={onClose}
            aria-label="Close application launcher"
          >
            <FiX aria-hidden="true" />
          </button>
        </header>

        <div className="mj-launcher__grid">
          {LAUNCHER_APP_IDS.map((id) => {
            const meta = APP_META[id];
            const Icon = APP_ICONS[id];
            const isOpen = windows.some((window) => window.id === id);

            return (
              <button
                key={id}
                type="button"
                className="mj-launcher__app"
                onClick={() => {
                  openWindow(id);
                  onClose();
                }}
              >
                <span className="mj-launcher__icon">
                  <Icon aria-hidden="true" />
                </span>
                <span className="mj-launcher__copy">
                  <strong>{meta.title}</strong>
                  <small>{meta.description}</small>
                </span>
                <span className="mj-launcher__state">{isOpen ? 'Open' : meta.code}</span>
              </button>
            );
          })}
        </div>

        <footer className="mj-launcher__footer">
          <ThemeSwitcher />
          <div className="mj-launcher__links">
            <a href={profile.github} target="_blank" rel="noopener noreferrer">
              <FiGithub aria-hidden="true" />
              GitHub
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <FiLinkedin aria-hidden="true" />
              LinkedIn
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </footer>
      </section>
    </div>
  );
}

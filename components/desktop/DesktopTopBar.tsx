'use client';

import { FiGithub, FiGrid } from 'react-icons/fi';
import { profile } from '@/data/site';
import { APP_META } from '@/lib/desktop/apps';
import { useClock } from '@/lib/desktop/useClock';
import { useContributions } from './ContributionProvider';
import { ProfileImage } from './ProfileImage';
import { ThemeSwitcher } from './ThemeSwitcher';
import { useWindowManager } from './WindowManagerProvider';

interface Props {
  onOpenLauncher: () => void;
}

export function DesktopTopBar({ onOpenLauncher }: Props) {
  const { windows, openWindow } = useWindowManager();
  const { status, currentYearTotal } = useContributions();
  const now = useClock();

  const visible = windows.filter((window) => !window.minimized).sort((a, b) => a.z - b.z);
  const active = visible[visible.length - 1];
  const activeTitle = active ? APP_META[active.id].title : 'Desktop';
  const openCount = windows.length;

  const time = now
    ? now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
    : '--:--';
  const date = now
    ? now
        .toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: '2-digit' })
        .toUpperCase()
    : '—';

  const contributionLabel =
    status === 'loading'
      ? 'Syncing GitHub activity'
      : currentYearTotal !== null
        ? `${currentYearTotal.toLocaleString()} GitHub contributions in ${new Date().getFullYear()}`
        : 'Open GitHub activity';

  return (
    <header className="mj-topbar">
      <div className="mj-topbar__brand">
        <ProfileImage className="mj-avatar--topbar" sizes="32px" priority />
        <div className="mj-topbar__brand-copy">
          <strong>{profile.initials} / WORKSTATION</strong>
          <span>{profile.shortName} · {profile.location}</span>
        </div>
      </div>

      <div className="mj-topbar__active" aria-live="polite">
        <span className="mj-topbar__path">WORKSPACE /</span>
        <strong>{activeTitle}</strong>
        <span className="mj-topbar__count">
          {openCount === 0 ? 'READY' : `${openCount} OPEN`}
        </span>
      </div>

      <div className="mj-topbar__right">
        <button
          type="button"
          className="mj-topbar__activity"
          onClick={() => openWindow('github')}
          title={contributionLabel}
          aria-label={contributionLabel}
        >
          <FiGithub aria-hidden="true" />
          <span>
            {status === 'ready' && currentYearTotal !== null
              ? `${currentYearTotal.toLocaleString()} · ${new Date().getFullYear()}`
              : status === 'error'
                ? 'GH'
                : 'SYNC'}
          </span>
        </button>

        <ThemeSwitcher compact />

        <button
          type="button"
          className="mj-topbar__apps"
          onClick={onOpenLauncher}
          aria-label="Open application launcher"
          title="Application launcher"
        >
          <FiGrid aria-hidden="true" />
          <span>Apps</span>
        </button>

        <div className="mj-topbar__clock" aria-label={`${date}, ${time}`}>
          <strong>{time}</strong>
          <span>{date}</span>
        </div>
      </div>
    </header>
  );
}

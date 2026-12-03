'use client';

import { FiArrowUpRight, FiGithub, FiGrid, FiLinkedin, FiMail, FiMapPin } from 'react-icons/fi';
import { education, profile } from '@/data/site';
import { APP_META } from '@/lib/desktop/apps';
import type { AppId } from '@/lib/desktop/types';
import { APP_ICONS } from './appIcons';
import { ProfileImage } from './ProfileImage';
import { useWindowManager } from './WindowManagerProvider';
import { CalendarWidget } from './widgets/CalendarWidget';
import { ContributionWidget } from './widgets/ContributionWidget';
import { FocusWidget } from './widgets/FocusWidget';
import { QuoteWidget } from './widgets/QuoteWidget';
import { ReadingWidget } from './widgets/ReadingWidget';

const QUICK_APPS: AppId[] = ['about', 'projects', 'experience', 'skills', 'achievements', 'terminal'];

interface Props {
  onOpenLauncher: () => void;
}

export function HomeDashboard({ onOpenLauncher }: Props) {
  const { openWindow } = useWindowManager();

  return (
    <section className="mj-home" aria-label="Workspace home">
      <div className="mj-home__inner">
        <header className="mj-card mj-home__hero">
          <ProfileImage className="mj-avatar--hero" sizes="(max-width: 768px) 112px, 132px" priority />
          <div className="mj-home__identity">
            <span className="mj-card__kicker">
              <span className="mj-status-dot" />
              {profile.availability}
            </span>
            <h1>{profile.name}</h1>
            <p>{profile.title}</p>
            <div className="mj-home__facts">
              <span>
                <FiMapPin aria-hidden="true" />
                {profile.location}
              </span>
              <span>{education.degree} · {education.period}</span>
            </div>
            <div className="mj-home__actions">
              <button type="button" className="mj-btn mj-btn--primary" onClick={() => openWindow('about')}>
                Open profile
              </button>
              <button type="button" className="mj-btn" onClick={() => openWindow('contact')}>
                <FiMail aria-hidden="true" />
                Contact
              </button>
              <a className="mj-btn" href={profile.github} target="_blank" rel="noopener noreferrer">
                <FiGithub aria-hidden="true" />
                GitHub
              </a>
              <a className="mj-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <FiLinkedin aria-hidden="true" />
                LinkedIn
              </a>
            </div>
          </div>
        </header>

        <section className="mj-home__launcher" aria-label="Quick launch">
          <header className="mj-card__head">
            <span className="mj-card__kicker">Quick launch</span>
            <button type="button" className="mj-card__action mj-card__action--inline" onClick={onOpenLauncher}>
              <FiGrid aria-hidden="true" />
              All apps
              <FiArrowUpRight aria-hidden="true" />
            </button>
          </header>
          <div className="mj-home__apps">
            {QUICK_APPS.map((id) => {
              const meta = APP_META[id];
              const Icon = APP_ICONS[id];
              return (
                <button key={id} type="button" className="mj-home__app" onClick={() => openWindow(id)}>
                  <span className="mj-home__app-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>
                    <strong>{meta.title}</strong>
                    <small>{meta.code}</small>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="mj-home__widgets">
          <QuoteWidget variant="home" />
          <FocusWidget variant="home" />
          <CalendarWidget variant="home" />
          <ContributionWidget variant="home" />
          <ReadingWidget variant="home" />
        </div>

        <p className="mj-home__hint">
          Windows are draggable and resizable on larger screens. On a phone, each application opens
          full screen.
        </p>
      </div>
    </section>
  );
}

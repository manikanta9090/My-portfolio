'use client';

import { FiBriefcase, FiExternalLink } from 'react-icons/fi';
import { experience, profile } from '@/data/site';
import { useWindowManager } from '../WindowManagerProvider';

export function ExperienceApp() {
  const { openWindow } = useWindowManager();

  return (
    <article className="mj-app mj-experience">
      <header className="mj-app__head">
        <span className="mj-app__eyebrow">Career / professional record</span>
        <h1 className="mj-app__title">Experience</h1>
        <p className="mj-app__lede">
          Business, brand and marketing roles are labelled clearly. Software engineering work is
          documented under Projects.
        </p>
      </header>

      <ol className="mj-timeline">
        {experience.map((item) => (
          <li key={`${item.company}-${item.role}`}>
            <span className="mj-timeline__marker" aria-hidden="true">
              <FiBriefcase />
            </span>
            <div className="mj-timeline__card">
              <div className="mj-timeline__top">
                <div>
                  <h2>{item.role}</h2>
                  <p>{item.company}</p>
                </div>
                <div className="mj-timeline__meta">
                  <span>{item.period}</span>
                  <span className="mj-chip">{item.kind}</span>
                </div>
              </div>
              <p className="mj-timeline__description">{item.description}</p>
              {item.note && <p className="mj-timeline__note">{item.note}</p>}
            </div>
          </li>
        ))}
      </ol>

      <footer className="mj-app__footer">
        <button type="button" className="mj-text-link" onClick={() => openWindow('projects')}>
          View engineering projects
          <span aria-hidden="true">→</span>
        </button>
        <a className="mj-text-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn profile
          <FiExternalLink aria-hidden="true" />
        </a>
      </footer>
    </article>
  );
}

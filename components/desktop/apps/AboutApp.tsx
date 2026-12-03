'use client';

import {
  FiArrowUpRight,
  FiBookOpen,
  FiBriefcase,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from 'react-icons/fi';
import { education, profile } from '@/data/site';
import { ProfileImage } from '../ProfileImage';
import { useWindowManager } from '../WindowManagerProvider';

export function AboutApp() {
  const { openWindow } = useWindowManager();

  return (
    <article className="mj-app mj-about">
      <header className="mj-about__hero">
        <ProfileImage className="mj-avatar--about" sizes="(max-width: 768px) 104px, 132px" priority />
        <div>
          <span className="mj-app__eyebrow">
            <span className="mj-status-dot" />
            Profile / Hyderabad, India
          </span>
          <h1 className="mj-app__title">{profile.name}</h1>
          <p className="mj-app__role">{profile.title}</p>
          <p className="mj-about__location">
            <FiMapPin aria-hidden="true" />
            {profile.location}
          </p>
          <div className="mj-app__actions">
            <a className="mj-btn mj-btn--primary" href={profile.github} target="_blank" rel="noopener noreferrer">
              <FiGithub aria-hidden="true" />
              GitHub
              <FiArrowUpRight aria-hidden="true" />
            </a>
            <a className="mj-btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <FiLinkedin aria-hidden="true" />
              LinkedIn
            </a>
            <button type="button" className="mj-btn" onClick={() => openWindow('contact')}>
              <FiMail aria-hidden="true" />
              Contact
            </button>
          </div>
        </div>
      </header>

      <p className="mj-about__availability">{profile.availability}</p>

      <div className="mj-app__prose">
        <p>{profile.introduction}</p>
        <p>{profile.background}</p>
      </div>

      <div className="mj-about__grid">
        <section className="mj-mini-card">
          <span className="mj-mini-card__label">
            <FiBriefcase aria-hidden="true" />
            Technical interests
          </span>
          <ul className="mj-list">
            {profile.interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </section>

        <section className="mj-mini-card">
          <span className="mj-mini-card__label">
            <FiBookOpen aria-hidden="true" />
            Currently learning
          </span>
          <ul className="mj-list">
            {profile.learning.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mj-mini-card mj-mini-card--wide">
          <span className="mj-mini-card__label">Development philosophy</span>
          <p>{profile.philosophy}</p>
        </section>
      </div>

      <section className="mj-mini-card mj-education">
        <span className="mj-mini-card__label">Education</span>
        <strong>{education.degree}</strong>
        <p>{education.specialisation}</p>
        <p>
          {education.institution} · {education.period}
        </p>
      </section>

      <footer className="mj-app__footer">
        <button type="button" className="mj-text-link" onClick={() => openWindow('projects')}>
          Explore verified projects
          <span aria-hidden="true">→</span>
        </button>
        <span className="mj-app__hint">Drag the title bar to move this window.</span>
      </footer>
    </article>
  );
}

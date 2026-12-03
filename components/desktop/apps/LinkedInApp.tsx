'use client';

import { FiArrowUpRight, FiLinkedin, FiMapPin } from 'react-icons/fi';
import { education, experience, profile } from '@/data/site';

export function LinkedInApp() {
  return (
    <article className="mj-app mj-linkedin">
      <header className="mj-app__head">
        <span className="mj-app__eyebrow">
          <FiLinkedin aria-hidden="true" />
          Professional profile
        </span>
        <h1 className="mj-app__title">{profile.name}</h1>
        <p className="mj-app__role">{profile.title}</p>
        <p className="mj-linkedin__location">
          <FiMapPin aria-hidden="true" />
          {profile.location}
        </p>
      </header>

      <div className="mj-linkedin__card">
        <div className="mj-linkedin__initials">{profile.initials}</div>
        <div>
          <strong>{profile.linkedin.replace('https://www.linkedin.com/in/', 'linkedin.com/in/')}</strong>
          <p>
            The LinkedIn profile is the canonical place for professional background, roles and
            updates. This window does not scrape or mirror private profile data.
          </p>
        </div>
      </div>

      <div className="mj-linkedin__facts">
        <div>
          <span>Current role</span>
          <strong>{experience[0].role}</strong>
          <small>{experience[0].company} · {experience[0].period}</small>
        </div>
        <div>
          <span>Education</span>
          <strong>{education.degree}</strong>
          <small>{education.institution} · {education.period}</small>
        </div>
      </div>

      <footer className="mj-app__footer">
        <a className="mj-btn mj-btn--primary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          <FiLinkedin aria-hidden="true" />
          Open LinkedIn
          <FiArrowUpRight aria-hidden="true" />
        </a>
        <span className="mj-app__hint">{profile.availability}</span>
      </footer>
    </article>
  );
}

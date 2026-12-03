'use client';

import { FiCheck, FiClock, FiMail } from 'react-icons/fi';
import { profile } from '@/data/site';

export function ResumeApp() {
  return (
    <article className="mj-app mj-resume">
      <header className="mj-app__head">
        <span className="mj-app__eyebrow">Documents / status</span>
        <h1 className="mj-app__title">Resume</h1>
        <p className="mj-app__lede">
          The latest verified resume PDF has not been supplied yet. Previous resume files remain in
          the repository but are intentionally not exposed here until they are updated.
        </p>
      </header>

      <section className="mj-resume__placeholder">
        <span className="mj-resume__icon">
          <FiClock aria-hidden="true" />
        </span>
        <div>
          <h2>Updated resume pending</h2>
          <p>
            This viewer will display the latest PDF in-window with a download option once the new
            file is provided. No outdated document links are shown.
          </p>
        </div>
      </section>

      <div className="mj-resume__columns">
        <section className="mj-mini-card">
          <span className="mj-mini-card__label">
            <FiCheck aria-hidden="true" />
            Ready in this portfolio
          </span>
          <ul className="mj-list">
            <li>Verified project case studies</li>
            <li>Technical skills by discipline</li>
            <li>Experience timeline with honest labels</li>
            <li>Achievement placements without invented details</li>
          </ul>
        </section>
        <section className="mj-mini-card">
          <span className="mj-mini-card__label">Waiting on the new PDF</span>
          <ul className="mj-list">
            <li>Latest resume file</li>
            <li>Final contact and role preferences</li>
            <li>In-window PDF preview</li>
            <li>Download action</li>
          </ul>
        </section>
      </div>

      <footer className="mj-app__footer">
        <a className="mj-btn mj-btn--primary" href={`mailto:${profile.email}?subject=Resume%20request`}>
          <FiMail aria-hidden="true" />
          Request the current resume
        </a>
        <span className="mj-app__hint">No outdated PDF links are exposed.</span>
      </footer>
    </article>
  );
}

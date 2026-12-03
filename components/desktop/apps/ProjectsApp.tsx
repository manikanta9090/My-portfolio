'use client';

import { useMemo, useState } from 'react';
import {
  FiArrowUpRight,
  FiChevronLeft,
  FiExternalLink,
  FiGithub,
  FiLayers,
} from 'react-icons/fi';
import { projectById, verifiedProjects } from '@/data/verified-projects';

const CATEGORIES = ['All', ...Array.from(new Set(verifiedProjects.map((project) => project.category)))];

export function ProjectsApp() {
  const [category, setCategory] = useState('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = selectedId ? projectById[selectedId] : null;

  const filtered = useMemo(
    () =>
      category === 'All'
        ? verifiedProjects
        : verifiedProjects.filter((project) => project.category === category),
    [category],
  );

  if (selected) {
    return (
      <article className="mj-app mj-project-detail">
        <button type="button" className="mj-back" onClick={() => setSelectedId(null)}>
          <FiChevronLeft aria-hidden="true" />
          All projects
        </button>

        <header className="mj-project-detail__head">
          <div>
            <span className="mj-app__eyebrow">{selected.category}</span>
            <h1 className="mj-app__title">{selected.name}</h1>
            <p className="mj-app__role">{selected.tagline}</p>
          </div>
          <span className={`mj-status mj-status--${selected.statusTone}`}>{selected.status}</span>
        </header>

        <div className="mj-app__actions">
          <a className="mj-btn mj-btn--primary" href={selected.github} target="_blank" rel="noopener noreferrer">
            <FiGithub aria-hidden="true" />
            Repository
            <FiArrowUpRight aria-hidden="true" />
          </a>
          {selected.live && (
            <a className="mj-btn" href={selected.live} target="_blank" rel="noopener noreferrer">
              <FiExternalLink aria-hidden="true" />
              Live application
            </a>
          )}
        </div>

        {selected.achievement && <p className="mj-project-detail__achievement">{selected.achievement}</p>}

        <div className="mj-app__prose">
          <p>{selected.description}</p>
        </div>

        <section className="mj-detail-block">
          <h2>Problem</h2>
          <p>{selected.problem}</p>
        </section>

        <section className="mj-detail-block">
          <h2>
            <FiLayers aria-hidden="true" />
            Stack
          </h2>
          <div className="mj-chips">
            {selected.stack.map((tech) => (
              <span key={tech} className="mj-chip">
                {tech}
              </span>
            ))}
          </div>
        </section>

        <section className="mj-detail-block">
          <h2>My contribution</h2>
          <ul className="mj-bullets">
            {selected.contribution.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="mj-detail-block">
          <h2>Implementation notes</h2>
          <ul className="mj-bullets">
            {selected.implementation.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        {selected.note && (
          <aside className="mj-callout">
            <strong>Note</strong>
            <p>{selected.note}</p>
          </aside>
        )}
      </article>
    );
  }

  return (
    <article className="mj-app mj-projects">
      <header className="mj-app__head">
        <div>
          <span className="mj-app__eyebrow">Verified work / {verifiedProjects.length} repositories</span>
          <h1 className="mj-app__title">Project explorer</h1>
          <p className="mj-app__lede">
            Engineering work documented in public repositories. Open a project for the problem,
            stack, contribution and implementation details.
          </p>
        </div>
      </header>

      <div className="mj-filter" role="group" aria-label="Filter projects by category">
        {CATEGORIES.map((option) => (
          <button
            key={option}
            type="button"
            className={option === category ? 'is-active' : ''}
            aria-pressed={option === category}
            onClick={() => setCategory(option)}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mj-project-grid">
        {filtered.map((project) => (
          <button
            key={project.id}
            type="button"
            className="mj-project-card"
            onClick={() => setSelectedId(project.id)}
          >
            <span className="mj-project-card__top">
              <span className="mj-project-card__category">{project.category}</span>
              <span className={`mj-status mj-status--${project.statusTone}`}>{project.status}</span>
            </span>
            <strong>{project.name}</strong>
            <span className="mj-project-card__tagline">{project.tagline}</span>
            <span className="mj-project-card__stack">
              {project.stack.slice(0, 4).map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </span>
            <span className="mj-project-card__open">
              Open case study
              <FiArrowUpRight aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
    </article>
  );
}

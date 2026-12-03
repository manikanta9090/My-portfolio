'use client';

import { FiCode } from 'react-icons/fi';
import { skillGroups } from '@/data/site';

export function SkillsApp() {
  return (
    <article className="mj-app mj-skills">
      <header className="mj-app__head">
        <span className="mj-app__eyebrow">Capabilities / grouped by discipline</span>
        <h1 className="mj-app__title">Technical skills</h1>
        <p className="mj-app__lede">
          Tools and languages used across the projects in this portfolio. No proficiency scores or
          progress bars.
        </p>
      </header>

      <div className="mj-skill-grid">
        {skillGroups.map((group, index) => (
          <section key={group.category} className="mj-skill-card">
            <header>
              <span className="mj-skill-card__index">{String(index + 1).padStart(2, '0')}</span>
              <FiCode aria-hidden="true" />
              <h2>{group.category}</h2>
            </header>
            <p>{group.summary}</p>
            <div className="mj-chips">
              {group.skills.map((skill) => (
                <span key={skill} className="mj-chip">
                  {skill}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}

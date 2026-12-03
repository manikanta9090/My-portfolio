'use client';

import { FiAward, FiArrowUpRight } from 'react-icons/fi';
import { achievements } from '@/data/site';
import { useWindowManager } from '../WindowManagerProvider';

export function AchievementsApp() {
  const { openWindow } = useWindowManager();

  return (
    <article className="mj-app mj-achievements">
      <header className="mj-app__head">
        <span className="mj-app__eyebrow">Recognition / verified placements</span>
        <h1 className="mj-app__title">Achievements</h1>
        <p className="mj-app__lede">
          Hackathon and competition placements. Dates and prize amounts are intentionally omitted
          because they are not part of the verified record.
        </p>
      </header>

      <div className="mj-achievement-grid">
        {achievements.map((item, index) => (
          <section key={item.title} className="mj-achievement-card">
            <div className="mj-achievement-card__rank">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <FiAward aria-hidden="true" />
            </div>
            <strong className="mj-achievement-card__placement">{item.placement}</strong>
            <h2>{item.title}</h2>
            <p>{item.context}</p>
            {item.project && (
              <button type="button" className="mj-card__action" onClick={() => openWindow('projects')}>
                View {item.project}
                <FiArrowUpRight aria-hidden="true" />
              </button>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}

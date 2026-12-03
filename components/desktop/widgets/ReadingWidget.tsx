'use client';

import { FiArrowUpRight, FiBookOpen } from 'react-icons/fi';
import { readingList } from '@/data/site';
import { useWindowManager } from '../WindowManagerProvider';

interface Props {
  variant?: 'rail' | 'home';
}

export function ReadingWidget({ variant = 'rail' }: Props) {
  const { openWindow } = useWindowManager();
  const entries = variant === 'home' ? readingList.slice(0, 6) : readingList.slice(0, 4);

  return (
    <section className={`mj-card mj-reading mj-reading--${variant}`} aria-label="Reading list">
      <header className="mj-card__head">
        <span className="mj-card__kicker">
          <FiBookOpen aria-hidden="true" />
          Reading
        </span>
        <span className="mj-card__meta">{readingList.length.toString().padStart(2, '0')} refs</span>
      </header>

      <ol className="mj-reading__list">
        {entries.map((item, index) => (
          <li key={item.href}>
            <a href={item.href} target="_blank" rel="noopener noreferrer">
              <span className="mj-reading__index">{String(index + 1).padStart(2, '0')}</span>
              <span className="mj-reading__copy">
                <strong>{item.title}</strong>
                <small>
                  {item.author} · {item.topic}
                </small>
              </span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          </li>
        ))}
      </ol>

      <button type="button" className="mj-card__action" onClick={() => openWindow('reading')}>
        Open reading list
        <span aria-hidden="true">→</span>
      </button>
    </section>
  );
}

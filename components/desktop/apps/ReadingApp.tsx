'use client';

import { FiArrowUpRight, FiBookOpen } from 'react-icons/fi';
import { readingList } from '@/data/site';

export function ReadingApp() {
  return (
    <article className="mj-app mj-reading-app">
      <header className="mj-app__head">
        <span className="mj-app__eyebrow">
          <FiBookOpen aria-hidden="true" />
          References / {readingList.length} entries
        </span>
        <h1 className="mj-app__title">Reading list</h1>
        <p className="mj-app__lede">
          Official documentation and published technical references used across the projects in this
          portfolio.
        </p>
      </header>

      <div className="mj-reading-app__list">
        {readingList.map((item, index) => (
          <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer">
            <span className="mj-reading-app__index">{String(index + 1).padStart(2, '0')}</span>
            <span className="mj-reading-app__copy">
              <span className="mj-reading-app__topic">{item.topic}</span>
              <strong>{item.title}</strong>
              <small>{item.author}</small>
              <p>{item.note}</p>
            </span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </article>
  );
}

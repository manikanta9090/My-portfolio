'use client';

import { FiEdit3 } from 'react-icons/fi';
import { projectNotes } from '@/data/site';

export function NotesApp() {
  return (
    <article className="mj-app mj-notes">
      <header className="mj-app__head">
        <span className="mj-app__eyebrow">
          <FiEdit3 aria-hidden="true" />
          Build notes / decisions
        </span>
        <h1 className="mj-app__title">Engineering notes</h1>
        <p className="mj-app__lede">
          Short notes derived from the public project documentation. They document trade-offs, not
          invented achievements.
        </p>
      </header>

      <div className="mj-notes__list">
        {projectNotes.map((note) => (
          <section key={note.title} className="mj-note-card">
            <span className="mj-note-card__tag">{note.tag}</span>
            <h2>{note.title}</h2>
            <p>{note.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}

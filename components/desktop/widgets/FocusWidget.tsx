'use client';

import { FiArrowUpRight } from 'react-icons/fi';
import { focus } from '@/data/site';
import { useWindowManager } from '../WindowManagerProvider';

interface Props {
  variant?: 'rail' | 'home';
}

export function FocusWidget({ variant = 'rail' }: Props) {
  const { openWindow } = useWindowManager();

  return (
    <section className={`mj-card mj-focus mj-focus--${variant}`} aria-label="Current focus and availability">
      <header className="mj-card__head">
        <span className="mj-card__kicker">
          <span className="mj-status-dot" />
          Status
        </span>
        <span className="mj-card__meta">Available</span>
      </header>

      <dl className="mj-focus__rows">
        <div>
          <dt>Building</dt>
          <dd>{focus.building}</dd>
        </div>
        <div>
          <dt>Learning</dt>
          <dd>{focus.learning}</dd>
        </div>
        <div>
          <dt>Exploring</dt>
          <dd>{focus.exploring}</dd>
        </div>
      </dl>

      <p className="mj-focus__availability">{focus.availability}</p>

      <button type="button" className="mj-focus__cta" onClick={() => openWindow('contact')}>
        Start a conversation
        <FiArrowUpRight aria-hidden="true" />
      </button>
    </section>
  );
}

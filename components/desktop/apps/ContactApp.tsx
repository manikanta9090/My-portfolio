'use client';

import { useEffect, useRef, useState } from 'react';
import {
  FiArrowUpRight,
  FiCheck,
  FiCopy,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiMapPin,
} from 'react-icons/fi';
import { profile } from '@/data/site';

type CopyState = 'idle' | 'copied' | 'error';

export function ContactApp() {
  const [copyState, setCopyState] = useState<CopyState>('idle');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const resetLater = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setCopyState('idle'), 2200);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyState('copied');
    } catch {
      setCopyState('error');
    }
    resetLater();
  };

  return (
    <article className="mj-app mj-contact">
      <header className="mj-app__head">
        <span className="mj-app__eyebrow">
          <span className="mj-status-dot" />
          Open channel
        </span>
        <h1 className="mj-app__title">Let&apos;s build something reliable.</h1>
        <p className="mj-app__lede">{profile.availability}</p>
      </header>

      <section className="mj-contact__email">
        <div>
          <span className="mj-mini-card__label">Email</span>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <button type="button" className="mj-btn mj-btn--primary" onClick={copyEmail}>
          {copyState === 'copied' ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
          {copyState === 'copied' ? 'Copied' : copyState === 'error' ? 'Copy failed' : 'Copy email'}
        </button>
      </section>

      <p className="mj-contact__copy-status" aria-live="polite">
        {copyState === 'copied'
          ? 'Email address copied to the clipboard.'
          : copyState === 'error'
            ? 'Clipboard access is unavailable. Use the mail link instead.'
            : ''}
      </p>

      <div className="mj-contact__grid">
        <a className="mj-contact__card" href={profile.github} target="_blank" rel="noopener noreferrer">
          <FiGithub aria-hidden="true" />
          <strong>GitHub</strong>
          <span>@{profile.githubHandle}</span>
          <FiArrowUpRight aria-hidden="true" />
        </a>
        <a className="mj-contact__card" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          <FiLinkedin aria-hidden="true" />
          <strong>LinkedIn</strong>
          <span>Juttu Manikanta</span>
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>

      <footer className="mj-app__footer">
        <span className="mj-contact__location">
          <FiMapPin aria-hidden="true" />
          {profile.location}
        </span>
        <a className="mj-text-link" href={`mailto:${profile.email}`}>
          <FiMail aria-hidden="true" />
          Open mail client
        </a>
      </footer>
    </article>
  );
}

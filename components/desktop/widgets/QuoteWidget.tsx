'use client';

import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { buildNotes } from '@/data/quotes';

interface Props {
  variant?: 'rail' | 'home';
}

export function QuoteWidget({ variant = 'rail' }: Props) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reduceMotion = useReducedMotion();
  const motionPaused = mounted && Boolean(reduceMotion);
  const note = buildNotes[index];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (paused || motionPaused) return;

    const timer = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      setIndex((current) => (current + 1) % buildNotes.length);
    }, 13000);

    return () => window.clearInterval(timer);
  }, [paused, motionPaused, index]);

  const go = (direction: number) => {
    setIndex((current) => (current + direction + buildNotes.length) % buildNotes.length);
  };

  return (
    <section
      className={`mj-card mj-quote mj-quote--${variant}`}
      aria-label="Rotating developer build notes"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <header className="mj-card__head">
        <span className="mj-card__kicker">
          <span className="mj-status-dot" />
          Build notes
        </span>
        <span className="mj-card__meta">
          {paused || motionPaused ? 'Paused' : 'Auto · 13s'}
        </span>
      </header>

      <div className="mj-quote__body">
        <AnimatePresence initial={false} mode="wait">
          <motion.blockquote
            key={note.id}
            initial={motionPaused ? false : { opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={motionPaused ? undefined : { opacity: 0, y: -5 }}
            transition={{ duration: motionPaused ? 0 : 0.22, ease: 'easeOut' }}
          >
            <p>“{note.text}”</p>
            <footer title={note.source}>
              <span>{note.author}</span>
              <span aria-hidden="true">/</span>
              <span>{note.category}</span>
            </footer>
          </motion.blockquote>
        </AnimatePresence>
      </div>

      <div className="mj-quote__controls">
        <div className="mj-quote__dots" role="tablist" aria-label="Build notes">
          {buildNotes.map((item, dotIndex) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-label={`Show note ${dotIndex + 1}: ${item.category}`}
              aria-selected={dotIndex === index}
              className={dotIndex === index ? 'is-active' : ''}
              onClick={() => setIndex(dotIndex)}
            />
          ))}
        </div>
        <div className="mj-quote__nav">
          <button type="button" onClick={() => go(-1)} aria-label="Previous build note">
            ‹
          </button>
          <button type="button" onClick={() => go(1)} aria-label="Next build note">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}

'use client';

import { FiArrowUpRight } from 'react-icons/fi';
import { profile, socialLinks } from '@/data/site';

export function SocialsApp() {
  return (
    <article className="mj-app mj-socials">
      <header className="mj-app__head">
        <span className="mj-app__eyebrow">Public channels</span>
        <h1 className="mj-app__title">Social links</h1>
        <p className="mj-app__lede">{profile.availability}</p>
      </header>

      <div className="mj-social-grid">
        {socialLinks.map((link) => (
          <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="mj-social-card">
            <span className="mj-social-card__label">{link.label}</span>
            <strong>{link.value}</strong>
            <p>{link.description}</p>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </article>
  );
}

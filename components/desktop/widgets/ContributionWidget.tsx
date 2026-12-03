'use client';

import { useEffect, useMemo, useState } from 'react';
import { FiArrowUpRight, FiGithub, FiRefreshCw } from 'react-icons/fi';
import { profile } from '@/data/site';
import { ContributionHeatmap } from '../ContributionHeatmap';
import { useContributions } from '../ContributionProvider';

interface Props {
  variant?: 'rail' | 'home';
}

export function ContributionWidget({ variant = 'rail' }: Props) {
  const { status, error, contributions, totals, years, retry } = useContributions();
  const currentYear = new Date().getFullYear();
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    if (year !== null || years.length === 0) return;
    setYear(years.includes(currentYear) ? currentYear : years[0]);
  }, [year, years, currentYear]);

  const activeYear = year ?? (years.includes(currentYear) ? currentYear : years[0] ?? currentYear);
  const activities = useMemo(
    () => contributions.filter((activity) => activity.date.startsWith(`${activeYear}-`)),
    [contributions, activeYear],
  );
  const total = totals[activeYear] ?? activities.reduce((sum, activity) => sum + activity.count, 0);

  return (
    <section className={`mj-card mj-contrib mj-contrib--${variant}`} aria-label="GitHub contribution activity">
      <header className="mj-card__head">
        <span className="mj-card__kicker">
          <FiGithub aria-hidden="true" />
          GitHub activity
        </span>
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="mj-card__meta mj-card__meta--link"
        >
          {profile.githubHandle}
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </header>

      {status === 'loading' && (
        <div className="mj-contrib__loading" role="status">
          <span />
          <span />
          <span />
          <small>Syncing contribution calendar…</small>
        </div>
      )}

      {status === 'error' && (
        <div className="mj-contrib__error" role="alert">
          <p>{error ?? 'Contribution data is unavailable.'}</p>
          <button type="button" onClick={retry}>
            <FiRefreshCw aria-hidden="true" />
            Retry
          </button>
        </div>
      )}

      {status === 'ready' && activities.length > 0 && (
        <>
          <div className="mj-contrib__total">
            <strong>{total.toLocaleString()}</strong>
            <span>contributions in {activeYear}</span>
          </div>
          <ContributionHeatmap
            activities={activities}
            year={activeYear}
            size={variant === 'rail' ? 'mini' : 'summary'}
            showMonths={false}
          />
          <p className="mj-contrib__source">Contribution calendar via GitHub public activity.</p>
        </>
      )}
    </section>
  );
}

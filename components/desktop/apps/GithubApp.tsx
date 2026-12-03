'use client';

import { useEffect, useMemo, useState } from 'react';
import GitHubCalendar from 'react-github-calendar';
import { FiActivity, FiArrowUpRight, FiGithub, FiGitPullRequest, FiRefreshCw } from 'react-icons/fi';
import { profile } from '@/data/site';
import { verifiedProjects } from '@/data/verified-projects';
import { useContributions } from '../ContributionProvider';

const GITHUB_GREEN_THEME = {
  dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
};

export function GithubApp() {
  const { status, error, contributions, totals, years, retry } = useContributions();
  const currentYear = new Date().getFullYear();
  const [selectedYear, setSelectedYear] = useState<number>(currentYear);

  useEffect(() => {
    if (years.length === 0) return;
    if (!years.includes(selectedYear)) {
      setSelectedYear(years.includes(currentYear) ? currentYear : years[0]);
    }
  }, [years, selectedYear, currentYear]);

  const activities = useMemo(
    () => contributions.filter((activity) => activity.date.startsWith(`${selectedYear}-`)),
    [contributions, selectedYear],
  );
  const total = totals[selectedYear] ?? activities.reduce((sum, activity) => sum + activity.count, 0);

  return (
    <article className="mj-app mj-github">
      <header className="mj-github__head">
        <div>
          <span className="mj-app__eyebrow">
            <FiGithub aria-hidden="true" />
            github.com/{profile.githubHandle}
          </span>
          <h1 className="mj-app__title">GitHub activity</h1>
          <p className="mj-app__lede">
            Public contribution calendar and verified repositories. Counts come from GitHub activity
            data and are never hardcoded.
          </p>
        </div>
        <a className="mj-btn mj-btn--primary" href={profile.github} target="_blank" rel="noopener noreferrer">
          <FiGithub aria-hidden="true" />
          Profile
          <FiArrowUpRight aria-hidden="true" />
        </a>
      </header>

      {status === 'loading' && (
        <section className="mj-github__state" role="status">
          <FiActivity aria-hidden="true" />
          <div>
            <strong>Loading contribution calendar</strong>
            <p>Fetching public GitHub activity through the portfolio API.</p>
          </div>
        </section>
      )}

      {status === 'error' && (
        <section className="mj-github__state mj-github__state--error" role="alert">
          <FiActivity aria-hidden="true" />
          <div>
            <strong>Contribution data is unavailable</strong>
            <p>{error ?? 'The public contribution service did not respond.'}</p>
            <button type="button" className="mj-btn" onClick={retry}>
              <FiRefreshCw aria-hidden="true" />
              Retry
            </button>
          </div>
        </section>
      )}

      {status === 'ready' && (
        <>
          <section className="mj-github__summary">
            <div>
              <span>Selected year</span>
              <strong>{total.toLocaleString()} contributions</strong>
              <small>{selectedYear}</small>
            </div>
            <div className="mj-github__years" role="group" aria-label="Contribution year">
              {years.map((year) => (
                <button
                  key={year}
                  type="button"
                  className={year === selectedYear ? 'is-active' : ''}
                  aria-pressed={year === selectedYear}
                  onClick={() => setSelectedYear(year)}
                >
                  {year}
                </button>
              ))}
            </div>
          </section>

          <div className="mj-github__heatmap mj-github__heatmap--calendar">
            <GitHubCalendar
              username={profile.githubHandle}
              year={selectedYear}
              colorScheme="dark"
              theme={GITHUB_GREEN_THEME}
              blockSize={11}
              blockMargin={3}
              blockRadius={2}
              fontSize={9}
              hideTotalCount
              errorMessage="The GitHub calendar could not be loaded. Use the retry action above."
            />
          </div>

          <p className="mj-github__caption">
            Data is fetched from the public GitHub contribution calendar. Empty cells can mean no
            public activity, not missing private work.
          </p>
        </>
      )}

      <section className="mj-detail-block">
        <h2>Verified repositories</h2>
        <div className="mj-repo-list">
          {verifiedProjects.map((project) => (
            <a key={project.id} href={project.github} target="_blank" rel="noopener noreferrer">
              <FiGithub aria-hidden="true" />
              <span>
                <strong>{project.name}</strong>
                <small>{project.category}</small>
              </span>
              <FiArrowUpRight aria-hidden="true" />
            </a>
          ))}
        </div>
      </section>

      <section className="mj-detail-block">
        <h2>Open-source contribution</h2>
        <div className="mj-repo-list">
          <a
            href="https://github.com/medusajs/medusa/pull/15573"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGitPullRequest aria-hidden="true" />
            <span>
              <strong>Medusa — GMD currency support</strong>
              <small>Proposed contribution · PR #15573 · not merged</small>
            </span>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <p className="mj-github__caption">
          Proposed open-source contribution for GMD currency support, PR #15573. The pull request
          was closed as a duplicate and was not merged.
        </p>
      </section>
    </article>
  );
}

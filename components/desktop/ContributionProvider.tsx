'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export interface ContributionActivity {
  date: string;
  count: number;
  level: number;
}

type Status = 'loading' | 'ready' | 'error';

interface ContributionContextValue {
  status: Status;
  error: string | null;
  contributions: ContributionActivity[];
  totals: Record<number, number>;
  years: number[];
  currentYearTotal: number | null;
  retry: () => void;
}

const ContributionContext = createContext<ContributionContextValue | null>(null);

function isActivity(value: unknown): value is ContributionActivity {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;

  return (
    typeof item.date === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(item.date) &&
    typeof item.count === 'number' &&
    Number.isFinite(item.count) &&
    typeof item.level === 'number' &&
    Number.isFinite(item.level)
  );
}

export function ContributionProvider({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState<string | null>(null);
  const [contributions, setContributions] = useState<ContributionActivity[]>([]);
  const [totals, setTotals] = useState<Record<number, number>>({});
  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => setAttempt((value) => value + 1), []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    setStatus('loading');
    setError(null);

    fetch('/api/contributions', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Contribution service is unavailable.');
        const payload: unknown = await response.json();
        if (!payload || typeof payload !== 'object') throw new Error('Contribution data is malformed.');
        const record = payload as Record<string, unknown>;
        if (!Array.isArray(record.contributions) || !record.contributions.every(isActivity)) {
          throw new Error('Contribution data is malformed.');
        }

        const nextTotals: Record<number, number> = {};
        if (record.total && typeof record.total === 'object') {
          for (const [year, value] of Object.entries(record.total as Record<string, unknown>)) {
            const parsedYear = Number(year);
            if (Number.isInteger(parsedYear) && typeof value === 'number' && Number.isFinite(value)) {
              nextTotals[parsedYear] = Math.max(0, Math.round(value));
            }
          }
        }

        if (Object.keys(nextTotals).length === 0) {
          for (const activity of record.contributions) {
            const year = Number(activity.date.slice(0, 4));
            nextTotals[year] = (nextTotals[year] ?? 0) + activity.count;
          }
        }

        if (!active) return;
        setContributions(record.contributions);
        setTotals(nextTotals);
        setStatus('ready');
      })
      .catch((reason: unknown) => {
        if (!active || controller.signal.aborted) return;
        setStatus('error');
        setError(reason instanceof Error ? reason.message : 'Contribution data is unavailable.');
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, [attempt]);

  const years = useMemo(
    () => Object.keys(totals).map(Number).sort((a, b) => b - a),
    [totals],
  );

  const currentYearTotal = useMemo(() => {
    const year = new Date().getFullYear();
    return typeof totals[year] === 'number' ? totals[year] : null;
  }, [totals]);

  const value = useMemo<ContributionContextValue>(
    () => ({
      status,
      error,
      contributions,
      totals,
      years,
      currentYearTotal,
      retry,
    }),
    [status, error, contributions, totals, years, currentYearTotal, retry],
  );

  return <ContributionContext.Provider value={value}>{children}</ContributionContext.Provider>;
}

export function useContributions(): ContributionContextValue {
  const context = useContext(ContributionContext);
  if (!context) throw new Error('useContributions must be used inside ContributionProvider');
  return context;
}

'use client';

import { useEffect, useMemo, useState } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface Props {
  variant?: 'rail' | 'home';
}

const WEEKDAYS = [
  { short: 'S', long: 'Sunday' },
  { short: 'M', long: 'Monday' },
  { short: 'T', long: 'Tuesday' },
  { short: 'W', long: 'Wednesday' },
  { short: 'T', long: 'Thursday' },
  { short: 'F', long: 'Friday' },
  { short: 'S', long: 'Saturday' },
];

export function CalendarWidget({ variant = 'rail' }: Props) {
  const [today, setToday] = useState<Date | null>(null);
  const [view, setView] = useState<{ year: number; month: number } | null>(null);

  useEffect(() => {
    const sync = () => setToday(new Date());
    const now = new Date();

    sync();
    setView((current) =>
      current ?? { year: now.getFullYear(), month: now.getMonth() },
    );

    const timer = window.setInterval(sync, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  const model = useMemo(() => {
    if (!view) return null;

    const first = new Date(view.year, view.month, 1);
    const leading = first.getDay();
    const days = new Date(view.year, view.month + 1, 0).getDate();
    const cells: Array<number | null> = Array.from({ length: leading }, () => null);

    for (let day = 1; day <= days; day += 1) cells.push(day);
    while (cells.length % 7 !== 0) cells.push(null);

    return { leading, days, cells };
  }, [view]);

  const monthLabel = view
    ? new Date(view.year, view.month, 1).toLocaleDateString(undefined, {
        month: 'long',
        year: 'numeric',
      })
    : '';

  const shiftMonth = (direction: number) => {
    setView((current) => {
      if (!current) return current;
      const next = new Date(current.year, current.month + direction, 1);
      return { year: next.getFullYear(), month: next.getMonth() };
    });
  };

  const isCurrentMonth =
    Boolean(today && view) && today!.getFullYear() === view!.year && today!.getMonth() === view!.month;

  return (
    <section className={`mj-card mj-calendar mj-calendar--${variant}`} aria-label="Calendar">
      <header className="mj-card__head">
        <span className="mj-card__kicker">Calendar</span>
        <button
          type="button"
          className="mj-calendar__today"
          onClick={() => {
            if (!today) return;
            setView({ year: today.getFullYear(), month: today.getMonth() });
          }}
          disabled={isCurrentMonth}
        >
          Today
        </button>
      </header>

      <div className="mj-calendar__nav">
        <button type="button" onClick={() => shiftMonth(-1)} aria-label="Previous month">
          <FiChevronLeft aria-hidden="true" />
        </button>
        <strong aria-live="polite">{monthLabel || 'Loading calendar'}</strong>
        <button type="button" onClick={() => shiftMonth(1)} aria-label="Next month">
          <FiChevronRight aria-hidden="true" />
        </button>
      </div>

      {!model || !today ? (
        <div className="mj-calendar__skeleton" aria-hidden="true">
          {Array.from({ length: 42 }, (_, index) => (
            <span key={index} />
          ))}
        </div>
      ) : (
        <div className="mj-calendar__grid" role="grid" aria-label={monthLabel}>
          {WEEKDAYS.map((weekday) => (
            <abbr key={weekday.long} title={weekday.long} className="mj-calendar__weekday">
              {weekday.short}
            </abbr>
          ))}
          {model.cells.map((day, index) => {
            if (day === null) {
              return <span key={`empty-${index}`} className="mj-calendar__day is-empty" aria-hidden="true" />;
            }

            const date = new Date(view!.year, view!.month, day);
            const current =
              today.getFullYear() === view!.year &&
              today.getMonth() === view!.month &&
              today.getDate() === day;
            const label = date.toLocaleDateString(undefined, {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
            });

            return (
              <span
                key={date.toISOString()}
                className={`mj-calendar__day ${current ? 'is-today' : ''}`}
                role="gridcell"
                aria-current={current ? 'date' : undefined}
                aria-label={label}
              >
                {day}
              </span>
            );
          })}
        </div>
      )}
    </section>
  );
}

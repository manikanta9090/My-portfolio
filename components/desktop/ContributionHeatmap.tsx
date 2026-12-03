'use client';

import { useMemo, type CSSProperties } from 'react';
import type { ContributionActivity } from './ContributionProvider';

interface Props {
  activities: ContributionActivity[];
  year: number;
  size?: 'mini' | 'summary' | 'full';
  showMonths?: boolean;
  showLegend?: boolean;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function dateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ContributionHeatmap({
  activities,
  year,
  size = 'full',
  showMonths = true,
  showLegend = false,
}: Props) {
  const compact = size === 'mini';
  const model = useMemo(() => {
    const byDate = new Map(activities.map((activity) => [activity.date, activity]));
    const start = new Date(year, 0, 1);
    const daysInYear = new Date(year, 11, 31).getDate() === 31 && new Date(year, 1, 29).getDate() === 29 ? 366 : 365;
    const offset = start.getDay();
    const cells: Array<{ date: string; count: number; level: number } | null> = [];

    for (let index = 0; index < offset; index += 1) cells.push(null);

    for (let day = 0; day < daysInYear; day += 1) {
      const date = new Date(year, 0, 1 + day);
      const key = dateKey(date);
      const activity = byDate.get(key);
      cells.push({
        date: key,
        count: activity?.count ?? 0,
        level: activity?.level ?? 0,
      });
    }

    while (cells.length % 7 !== 0) cells.push(null);

    const weeks = cells.length / 7;
    const monthLabels: Array<{ label: string; column: number }> = [];

    for (let month = 0; month < 12; month += 1) {
      const first = new Date(year, month, 1);
      const dayOfYear = Math.floor((first.getTime() - start.getTime()) / 86400000);
      const column = Math.floor((offset + dayOfYear) / 7) + 1;
      const previous = monthLabels[monthLabels.length - 1];
      if (!previous || column - previous.column >= 3) {
        monthLabels.push({ label: MONTHS[month], column });
      }
    }

    const total = cells.reduce((sum, cell) => sum + (cell?.count ?? 0), 0);

    return { cells, weeks, monthLabels, total };
  }, [activities, year]);

  const cell = size === 'mini' ? '3px' : size === 'summary' ? '4px' : '10px';
  const gap = size === 'full' ? '3px' : '1px';
  const style = {
    '--mj-heat-cell': cell,
    '--mj-heat-gap': gap,
    '--mj-heat-weeks': model.weeks,
  } as CSSProperties;

  return (
    <div className={`mj-heatmap mj-heatmap--${size}`} style={style}>
      {showMonths && !compact && (
        <div className="mj-heatmap__months" aria-hidden="true">
          {model.monthLabels.map((month) => (
            <span key={month.label} style={{ gridColumnStart: month.column }}>
              {month.label}
            </span>
          ))}
        </div>
      )}

      <div
        className="mj-heatmap__grid"
        role="img"
        aria-label={`${model.total} GitHub contributions in ${year}`}
      >
        {model.cells.map((cell, index) =>
          cell ? (
            <span
              key={cell.date}
              className="mj-heatmap__cell"
              data-level={cell.level}
              title={`${cell.count} contribution${cell.count === 1 ? '' : 's'} on ${cell.date}`}
              aria-hidden="true"
            />
          ) : (
            <span key={`empty-${index}`} className="mj-heatmap__cell is-empty" aria-hidden="true" />
          ),
        )}
      </div>

      {showLegend && (
        <div className="mj-heatmap__legend" aria-hidden="true">
          <span>Less</span>
          {[0, 1, 2, 3, 4].map((level) => (
            <i key={level} className="mj-heatmap__cell" data-level={level} />
          ))}
          <span>More</span>
        </div>
      )}
    </div>
  );
}

import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const GITHUB_USERNAME = 'manikanta9090';
const SOURCE = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=all`;

interface RawActivity {
  date?: unknown;
  count?: unknown;
  level?: unknown;
}

function cleanContributions(value: unknown) {
  if (!Array.isArray(value)) return [];

  return value.flatMap((entry) => {
    const item = entry as RawActivity;
    if (typeof item.date !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(item.date)) return [];
    const count = typeof item.count === 'number' && Number.isFinite(item.count) ? Math.max(0, Math.round(item.count)) : 0;
    const levelValue = typeof item.level === 'number' ? Math.round(item.level) : 0;
    const level = Math.max(0, Math.min(4, levelValue));

    return [{ date: item.date, count, level }];
  });
}

export async function GET() {
  try {
    const response = await fetch(SOURCE, {
      headers: {
        Accept: 'application/json',
        'User-Agent': 'manikanta-portfolio/1.0',
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: 'GitHub contribution data is temporarily unavailable.' },
        { status: 502 },
      );
    }

    const payload: unknown = await response.json();
    const record = payload && typeof payload === 'object' ? (payload as Record<string, unknown>) : {};
    const contributions = cleanContributions(record.contributions);

    if (contributions.length === 0) {
      return NextResponse.json(
        { error: 'GitHub contribution data could not be read.' },
        { status: 502 },
      );
    }

    const totals: Record<string, number> = {};
    if (record.total && typeof record.total === 'object') {
      for (const [year, value] of Object.entries(record.total as Record<string, unknown>)) {
        if (/^\d{4}$/.test(year) && typeof value === 'number' && Number.isFinite(value)) {
          totals[year] = Math.max(0, Math.round(value));
        }
      }
    }

    if (Object.keys(totals).length === 0) {
      for (const activity of contributions) {
        const year = activity.date.slice(0, 4);
        totals[year] = (totals[year] ?? 0) + activity.count;
      }
    }

    return NextResponse.json(
      { total: totals, contributions },
      {
        headers: {
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      },
    );
  } catch {
    return NextResponse.json(
      { error: 'GitHub contribution data is temporarily unavailable.' },
      { status: 502 },
    );
  }
}

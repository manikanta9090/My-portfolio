'use client';

import { CalendarWidget } from './widgets/CalendarWidget';
import { ContributionWidget } from './widgets/ContributionWidget';
import { FocusWidget } from './widgets/FocusWidget';
import { QuoteWidget } from './widgets/QuoteWidget';
import { ReadingWidget } from './widgets/ReadingWidget';

export function WidgetRails() {
  return (
    <>
      <aside className="mj-rail mj-rail--left" aria-label="Left desktop widgets">
        <QuoteWidget />
        <ReadingWidget />
      </aside>
      <aside className="mj-rail mj-rail--right" aria-label="Right desktop widgets">
        <FocusWidget />
        <CalendarWidget />
        <ContributionWidget />
      </aside>
    </>
  );
}

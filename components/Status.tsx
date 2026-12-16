'use client';

import { useEffect, useState } from 'react';
import { dayName, status, type Day } from '@/lib/hours';

type Props = { hours: Day[]; locale: string; text: { openNow: string; opensAt: string; opensOn: string }; fallback?: string; lamp?: boolean };

/**
 * "Open now, until 23:00". The server cannot know the time, so it renders an
 * empty line of the same height and the browser fills it in.
 */
export function Status({ hours, locale, text }: Props) {
  const [now, setNow] = useState<ReturnType<typeof status>>(null);
  useEffect(() => {
    const tick = () => {
      const s = status(hours);
      setNow(s);
      document.documentElement.dataset.open = s?.state === 'open' ? 'yes' : 'no';
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [hours]);
  const line = now && (now.state === 'open' ? text.openNow : now.state === 'today' ? text.opensAt : text.opensOn).replace('{time}', now.time).replace('{day}', dayName(now.day, locale));
  return (
    <p className="status" data-state={now?.state}>
      {line ?? ' '}
    </p>
  );
}

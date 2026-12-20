'use client';

import { useEffect, useState } from 'react';
import type { Picture } from '@/content';
import { antwerpNow } from '@/lib/hours';
import { Photo } from './Photo';

const ROMAN = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

/** The cuckoo clock from their wall. Its hands show the time in Antwerp, now. */
export function Clock({ body, weight, text }: { body: Picture | null; weight: Picture | null; text: string }) {
  const [now, setNow] = useState({ minute: 600, time: '10:00', live: false });
  useEffect(() => {
    const tick = () => {
      const n = antwerpNow();
      setNow({ minute: n.minute + n.second / 60, time: n.time, live: true });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <figure className="clock" data-clock>
      <div className="clock__hang">
        <div className="clock__case">
        <Photo picture={weight} sizes="90px" className="clock__weight" decorative />
        <Photo picture={body} sizes="(max-width: 760px) 70vw, 420px" className="clock__body" decorative />
        <svg className="clock__dial" viewBox="-50 -50 100 100" aria-hidden focusable="false">
          <circle r="49" fill="#1d1a17" />
          <circle r="27.5" fill="#7a4a26" />
          <circle r="21" fill="none" stroke="#4e2c14" strokeWidth="1.6" />
          <circle r="14" fill="none" stroke="#4e2c14" strokeWidth="1.2" />
          {ROMAN.map((r, i) => (
            <text key={r} transform={`rotate(${i * 30}) translate(0 -32.500)`} textAnchor="middle" fill="#f6f1e6" fontSize="12.5" textLength={r.length > 3 ? 13 : undefined} lengthAdjust="spacingAndGlyphs">
              {r}
            </text>
          ))}
          <g fill="#f7ecd0" style={{ filter: 'drop-shadow(0 1px 1px rgb(0 0 0 / .6))' }}>
            <path transform={`rotate(${now.minute / 2})`} d="M-1.800 5 -1.200-13 -4.200-16.500 -1.200-19 0-29 1.200-19 4.200-16.500 1.200-13 1.800 5z" />
            <path transform={`rotate(${now.minute * 6})`} d="M-1.500 6-1-25-3.600-28.500-1-31.500 0-43 1-31.500 3.600-28.500 1-25 1.500 6z" />
            <circle r="3.600" />
          </g>
        </svg>
        </div>
      </div>
      <figcaption>{now.live ? text.replace('{time}', now.time) : ' '}</figcaption>
    </figure>
  );
}

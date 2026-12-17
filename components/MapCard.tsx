'use client';

import { useState } from 'react';

/** Nothing is sent to Google until the visitor asks for the map. */
export function MapCard({ embed, title, button, note }: { embed: string; title: string; button: string; note: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="map">
      {on ? (
        <iframe src={embed} title={title} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
      ) : (
        <>
          <button type="button" className="oval oval--ink" onClick={() => setOn(true)}>
            <span>{button}</span>
          </button>
          {note && <p>{note}</p>}
        </>
      )}
    </div>
  );
}

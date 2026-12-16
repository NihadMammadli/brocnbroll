import { Fragment } from 'react';

/** "ice-cold" stays in one piece: a heading never breaks at a hyphen. */
const whole = (text: string) =>
  text.split(/(\S+-\S+)/).map((w, i) =>
    i % 2 ? (
      <span key={i} style={{ whiteSpace: 'nowrap' }}>
        {w}
      </span>
    ) : (
      w
    ),
  );

/** `*words*` in the content take the accent colour. */
export function Rich({ children }: { children: string }) {
  return (
    <>
      {children.split('*').map((part, i) => (i % 2 ? <em key={i}>{whole(part)}</em> : <Fragment key={i}>{whole(part)}</Fragment>))}
    </>
  );
}

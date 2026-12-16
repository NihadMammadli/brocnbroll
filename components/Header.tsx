'use client';

import { useEffect, useRef, useState } from 'react';
import { Art, Icon } from './Art';

type Props = {
  root: string;
  links: { href: string; label: string }[];
  book: { href: string; label: string; short: string };
  tel: { href: string; label: string };
  langs: { code: string; hrefLang: string; href: string; name: string; current: boolean }[];
  ui: { nav: string; home: string; open: string; close: string; language: string };
};

/** Always there, always the same: where am I, how do I call, how do I book. */
export function Header({ root, links, book, tel, langs, ui }: Props) {
  const [open, setOpen] = useState(false);
  const sheet = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = sheet.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  const language = (
    <p className="langs" role="group" aria-label={ui.language}>
      {langs.map((l) => (
        <a key={l.code} href={l.href} hrefLang={l.hrefLang} lang={l.hrefLang} aria-label={l.name} aria-current={l.current ? 'true' : undefined}>
          {l.code}
        </a>
      ))}
    </p>
  );

  return (
    <header className="lintel">
      <a className="lintel__home" href={root} aria-label={ui.home}>
        <Art name="wordmark" className="lintel__word" />
      </a>
      <nav className="lintel__nav" aria-label={ui.nav}>
        {links.map((l) => (
          <a key={l.href} href={l.href}>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="lintel__end">
        {language}
        <a className="lintel__tel" href={tel.href}>
          <Icon name="phone" />
          <span>{tel.label}</span>
        </a>
        <a className="btn btn--small" href={book.href} target="_blank" rel="noopener" aria-label={book.label}>
          <span className="wide">{book.label}</span>
          <span className="short">{book.short}</span>
        </a>
        <button type="button" className="lintel__more" aria-label={ui.open} aria-expanded={open} onClick={() => setOpen(true)}>
          <Icon name="menu" />
        </button>
      </div>

      <dialog ref={sheet} className="sheet" aria-label={ui.nav} onClose={() => setOpen(false)}>
        <button type="button" className="sheet__close" aria-label={ui.close} onClick={() => setOpen(false)}>
          <Icon name="close" />
        </button>
        <nav>
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
        <a className="btn" href={book.href} target="_blank" rel="noopener">
          {book.label}
        </a>
        <a className="sheet__tel" href={tel.href}>
          {tel.label}
        </a>
        {language}
      </dialog>
    </header>
  );
}

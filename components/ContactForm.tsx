'use client';

import { useEffect, useRef, useState } from 'react';

type Props = {
  email: string;
  tel: { href: string; label: string };
  text: Record<'first' | 'last' | 'phone' | 'email' | 'subject' | 'message' | 'optional' | 'send' | 'off' | 'mail', string>;
};

/**
 * The form is complete, but nothing receives it yet. It says so instead of thanking for a
 * message that went nowhere, and offers what was typed as an email. To connect it, send
 * `data` in `submit` and show that it has arrived. Until the script is there the button is
 * off, so nothing typed here ever ends up in an address. The email is beside the form.
 */
export function ContactForm({ email, tel, text }: Props) {
  const [mail, setMail] = useState('');
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const note = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (mail) note.current?.focus();
  }, [mail]);

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const body = `${data.message}\n\n${data.first} ${data.last}\n${[data.phone, data.email].filter(Boolean).join('\n')}`;
    setMail(`mailto:${email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`);
  };

  const field = (name: 'first' | 'last' | 'phone' | 'email' | 'subject', rest: React.InputHTMLAttributes<HTMLInputElement>) => (
    <label className={`field field--${name}`}>
      <span>
        {text[name]} {!rest.required && <small>({text.optional})</small>}
      </span>
      <input name={name} maxLength={120} {...rest} />
    </label>
  );

  return (
    <form className="form" method="post" onSubmit={submit} onInput={() => mail && setMail('')}>
      {field('first', { required: true, autoComplete: 'given-name' })}
      {field('last', { required: true, autoComplete: 'family-name' })}
      {field('phone', { type: 'tel', autoComplete: 'tel' })}
      {field('email', { type: 'email', required: true, autoComplete: 'email' })}
      {field('subject', { required: true })}
      <label className="field field--message">
        <span>{text.message}</span>
        <textarea name="message" rows={5} required maxLength={3000} />
      </label>
      <div className="form__end">
        <button type="submit" className="oval" disabled={!ready}>
          <span>{text.send}</span>
        </button>
        <div role="status" tabIndex={-1} ref={note}>
          {mail && (
            <>
              <p>{text.off}</p>
              <p>
                <a href={mail}>{text.mail}</a>
                <a href={tel.href}>{tel.label}</a>
              </p>
            </>
          )}
        </div>
      </div>
    </form>
  );
}

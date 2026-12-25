'use client';
import { useState, type FormEvent } from 'react';

export default function ContactForm({ email }: { email: string }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [error, setError] = useState('');
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    try {
      const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error);
      form.reset(); setState('sent');
    } catch (err) {
      setError((err as Error).message || 'The message was not sent.'); setState('error');
    }
  }
  return (
    <form onSubmit={send}>
      <label>Your name<input name="name" required maxLength={100} autoComplete="name" /></label>
      <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
      <label>Message<textarea name="message" required minLength={10} maxLength={4000} rows={5} /></label>
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" className="trap" />
      <button className="button" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
      <p role="status">
        {state === 'sent' && 'Message sent. I’ll reply by email.'}
        {state === 'error' && <>{error} Email me at <a href={`mailto:${email}`}>{email}</a> instead.</>}
      </p>
    </form>
  );
}

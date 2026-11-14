'use client';

import { useState, type FormEvent } from 'react';
import { contact } from '@/content/site';

type Status = 'idle' | 'sending' | 'sent' | 'mail' | 'error';

const field =
  'mt-1 block w-full rounded-sm border border-muted/60 bg-surface px-3 py-2.5 text-ink placeholder:text-muted focus:border-royal';

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '');
    const email = String(data.get('email') ?? '');
    const message = String(data.get('message') ?? '');

    // No form service configured: hand the message to the visitor's email app.
    if (!contact.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      setStatus('mail');
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          Your name
          <input className={field} type="text" name="name" autoComplete="name" required />
        </label>
        <label className="block">
          Your email
          <input className={field} type="email" name="email" autoComplete="email" required />
        </label>
      </div>
      <label className="block">
        Message
        <textarea className={field} name="message" rows={5} required />
      </label>
      <button type="submit" className="btn btn-primary" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending message' : 'Send message'}
      </button>
      <p role="status" className="min-h-[1.65em] text-muted">
        {status === 'sent' && 'Message sent. I will reply by email.'}
        {status === 'mail' && 'Your email app should now be open with the message filled in. Press send there to finish.'}
        {status === 'error' && (
          <>
            The message could not be sent. Email me directly at{' '}
            <a className="link" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            .
          </>
        )}
      </p>
    </form>
  );
}

'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { formAction, hiddenFields } from '../data/guide';
import { sendSignup } from '../lib/activeCampaign';

// The email box and button. Used on the homepage and in the footer. Without
// JavaScript, the form still posts straight to ActiveCampaign.
export default function GuideForm({ button, showLabel = false }) {
  const id = useId();
  const thanks = useRef(null);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  // Moves screen readers and keyboards to the result once the form is gone.
  useEffect(() => {
    if (status === 'done') thanks.current?.focus();
  }, [status]);

  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    setStatus('sending');
    setMessage('');

    const result = await sendSignup(form);
    if (result.needsCheck) {
      // Finish on ActiveCampaign's own page, which can show the check.
      form.submit();
      return;
    }
    setMessage(result.message);
    setStatus(result.ok ? 'done' : 'failed');
  }

  if (status === 'done') {
    return (
      <div
        ref={thanks}
        tabIndex={-1}
        className="rounded border border-gold bg-pitch/70 px-5 py-4 outline-none"
      >
        <p className="text-lg font-bold text-flame">
          {message || 'Thank you for signing up.'}
        </p>
        <p className="mt-1 text-linen">
          Check your inbox for your free guide. If you don&rsquo;t see it in a few
          minutes, look in your spam folder.
        </p>
      </div>
    );
  }

  return (
    <form method="POST" action={formAction} onSubmit={submit}>
      {Object.entries(hiddenFields).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      <label
        htmlFor={`${id}-email`}
        className={showLabel ? 'mb-2 block font-semibold text-linen' : 'sr-only'}
      >
        Email
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="Type your email"
          aria-invalid={status === 'failed' || undefined}
          aria-describedby={status === 'failed' ? `${id}-error` : undefined}
          className="min-h-[3.25rem] w-full min-w-0 flex-1 rounded border border-gold/60 bg-pitch px-4 text-base text-linen transition-colors placeholder:text-ash hover:border-gold"
        />
        <button
          type="submit"
          disabled={status === 'sending'}
          className="button min-h-[3.25rem] whitespace-nowrap px-6 py-0 disabled:opacity-70"
        >
          {status === 'sending' ? 'Sending…' : button}
        </button>
      </div>
      {status === 'failed' && (
        <p id={`${id}-error`} role="alert" className="mt-3 font-semibold text-flame">
          {message ||
            'That did not go through. Turn off any ad blocker for this site, then try again.'}
        </p>
      )}
    </form>
  );
}

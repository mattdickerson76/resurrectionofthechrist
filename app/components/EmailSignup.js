'use client';

import { useState } from 'react';
import { signupEndpoint } from '../data/site';
import Icon from './Icon';

const messages = {
  done: 'Thank you. You are on the list.',
  failed: 'That did not go through. Please try again in a moment.',
  closed: 'Email updates open soon. Your address was not saved.',
};

// Sends the address to the form service set in data/site.js (signupEndpoint).
// Until that is filled in, visitors are told that nothing was saved.
export default function EmailSignup() {
  const [status, setStatus] = useState('idle');

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!signupEndpoint) {
      setStatus('closed');
      return;
    }
    setStatus('sending');
    try {
      const response = await fetch(signupEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Signup failed');
      form.reset();
      setStatus('done');
    } catch {
      setStatus('failed');
    }
  }

  return (
    <section id="signup" className="wrap py-16 sm:py-24">
      <div className="signup grid gap-8 px-6 py-10 sm:px-12 sm:py-14 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <Icon name="mail" className="h-10 w-10 text-gold" />
          <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">
            Get news of the films by email
          </h2>
          <p className="mt-4 leading-relaxed text-linen">
            Release dates, new footage and the biggest headlines, gathered by
            fans.
          </p>
        </div>
        <form onSubmit={submit}>
          <label htmlFor="signup-email" className="font-semibold text-linen">
            Email address
          </label>
          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            <input
              id="signup-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="name@example.com"
              className="min-h-[3.25rem] w-full min-w-0 flex-1 rounded border border-gold/60 bg-pitch px-4 text-base text-linen placeholder:text-ash hover:border-gold"
            />
            {/* Hidden from people. Spam bots fill it in and get filtered out. */}
            <input
              type="text"
              name="_gotcha"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <button
              type="submit"
              disabled={status === 'sending'}
              className="button min-h-[3.25rem] whitespace-nowrap py-0 disabled:opacity-70"
            >
              {status === 'sending' ? 'Sending…' : 'Sign me up'}
            </button>
          </div>
          <p role="status" className="mt-3 font-semibold text-flame empty:hidden">
            {messages[status]}
          </p>
          <p className="small mt-3">
            Emails come from this unofficial fan site, not from the filmmakers
            or the studio. You can leave the list at any time.
          </p>
        </form>
      </div>
    </section>
  );
}

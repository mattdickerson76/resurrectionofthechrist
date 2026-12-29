'use client';

import { useState } from 'react';
import { navLinks } from '../data/site';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      <p className="bg-gold px-4 py-2 text-center text-base font-bold leading-snug text-pitch">
        Unofficial fan site. Not affiliated with the film or its makers.{' '}
        <a href="#disclaimer" className="whitespace-nowrap underline underline-offset-2">
          Full disclaimer
        </a>
      </p>

      <div className="border-b border-edge bg-pitch">
        <div className="wrap flex items-center justify-between gap-4 py-3">
          <a
            href="#top"
            className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-4"
          >
            <span className="font-display text-lg leading-none text-linen sm:text-xl">
              Resurrection of the Christ
            </span>
            <span className="whitespace-nowrap rounded border border-gold px-2 py-1 text-sm font-bold leading-none text-gold">
              Unofficial Fan Site
            </span>
          </a>

          <nav aria-label="Main" className="hidden gap-6 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-base text-ash transition-colors hover:text-flame"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="min-h-11 rounded border border-edge px-4 py-2 text-base font-medium text-linen lg:hidden"
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>

        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className={`${open ? 'block' : 'hidden'} border-t border-edge lg:hidden`}
        >
          <ul className="wrap grid grid-cols-2 py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-linen"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

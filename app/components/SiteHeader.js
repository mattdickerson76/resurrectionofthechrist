'use client';

import { useState } from 'react';
import Link from 'next/link';
import { allLinks, navLinks } from '../data/site';

export default function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-edge bg-pitch">
      <div className="wrap flex max-w-7xl items-center justify-between gap-4 py-3">
        <Link
          href="/#top"
          className="flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-4"
        >
          <span className="font-display text-base leading-none text-linen sm:text-xl">
            Resurrection of the Christ
          </span>
          <span className="whitespace-nowrap rounded border border-gold px-2 py-1 text-sm font-bold leading-none text-gold">
            Unofficial Fan Site
          </span>
        </Link>

        <nav aria-label="Main" className="hidden gap-5 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[0.9375rem] text-ash transition-colors hover:text-flame"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="min-h-11 rounded border border-edge px-4 py-2 text-base font-semibold text-linen xl:hidden"
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`${open ? 'block' : 'hidden'} border-t border-edge xl:hidden`}
      >
        <ul className="wrap grid grid-cols-2 py-2">
          {allLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-3 text-linen"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { allLinks, navLinks } from '../data/site';
import Icon from './Icon';

// Sticks to the top of the screen together with the banner (see layout.js).
export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const current = (href) => (href === pathname ? 'page' : undefined);

  return (
    <header className="border-b border-gold/30 bg-pitch">
      <div className="wrap flex max-w-7xl items-center justify-between gap-4 py-2.5">
        <Link
          href="/"
          className="group flex flex-col items-start gap-1.5 xl:flex-row xl:items-center xl:gap-4"
        >
          <span className="font-display text-base leading-none text-linen transition-colors group-hover:text-flame sm:text-xl">
            Resurrection of the Christ
          </span>
          <span className="whitespace-nowrap rounded border border-gold px-2 py-1 text-sm font-bold leading-none text-gold">
            Unofficial Fan Site
          </span>
        </Link>

        <nav aria-label="Main" className="hidden gap-5 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current(link.href)}
              className="nav-link"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}
          className="flex h-12 w-12 items-center justify-center rounded border border-gold/60 text-gold transition-colors hover:border-flame hover:text-flame lg:hidden"
        >
          <Icon name={open ? 'close' : 'menu'} className="h-7 w-7" />
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Mobile"
        className={`${open ? 'block' : 'hidden'} max-h-[70vh] overflow-y-auto border-t border-edge lg:hidden`}
      >
        <ul className="wrap grid grid-cols-2 gap-x-6 py-3">
          {allLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={current(link.href)}
                onClick={() => setOpen(false)}
                className="block border-b border-edge py-3.5 text-lg text-linen transition-colors hover:text-flame aria-[current=page]:font-bold aria-[current=page]:text-gold"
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

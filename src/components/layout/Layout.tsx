import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import data from '../../data/menu.json';
import type { MenuData } from '../../types/menu';
import StickyBottomBar from './StickyBottomBar';

const { business } = data as unknown as MenuData;

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/faq', label: 'How to Order' },
  { to: '/contact', label: 'Contact' },
];

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = decodeURIComponent(hash.slice(1));
    // Wait a tick so the new page has rendered before looking for the element.
    const t = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ block: 'start' });
    }, 0);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);

  return null;
}

export default function Layout() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="min-h-screen pb-24 md:pb-0">
      <ScrollManager />

      <header className="sticky top-0 z-30 border-b border-ink/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2">
          <NavLink
            to="/"
            onClick={() => setOpen(false)}
            className="font-heading text-xl font-bold text-brand"
          >
            {business.name}
          </NavLink>

          {/* Desktop nav */}
          <nav aria-label="Main" className="hidden gap-5 md:flex">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === '/'}
                className={({ isActive }) =>
                  `font-semibold ${isActive ? 'text-brand underline' : ''}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((o) => !o)}
            className="flex h-11 w-11 items-center justify-center rounded-xl ring-1 ring-ink/20 md:hidden"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {/* Floating panel: absolute, so it overlays the page instead of pushing it down */}
        {open && (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full border-b border-ink/10 bg-cream shadow-lg md:hidden"
          >
            <ul className="mx-auto max-w-5xl px-4 py-2">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={l.to}
                    end={l.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `flex min-h-12 items-center border-b border-ink/10 text-lg font-semibold last:border-b-0 ${
                        isActive ? 'text-brand' : ''
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      {/* Backdrop: tap anywhere outside the panel to close. */}
      {open && (
        <button
          type="button"
          aria-label="Close menu"
          tabIndex={-1}
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-[25] cursor-default bg-ink/30 md:hidden"
        />
      )}

      <main className="mx-auto max-w-5xl px-4 py-6">
        <Outlet />
      </main>

      <footer className="mx-auto max-w-5xl px-4 py-8 text-sm text-ink/70">
        © {new Date().getFullYear()} {business.name} · Homemade in {business.location}
      </footer>

      <StickyBottomBar />
    </div>
  );
}
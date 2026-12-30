import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../assets/logo.svg';

const NAV_LINKS = [
  { to: '/', label: 'Overview' },
  { to: '/tutorial', label: 'Guide' },
];

export default function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 inset-x-0 z-50 h-16 bg-white/90 backdrop-blur-md border-b border-[var(--color-border)]">
      <div className="max-w-5xl h-full mx-auto px-5 sm:px-8 flex items-center justify-between">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="inline-flex items-center focus:outline-none"
          aria-label="Unfolo home"
        >
          <img src={logo} alt="Unfolo" className="h-7 w-auto" />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
          {NAV_LINKS.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`text-sm transition-colors ${
                isActive(to)
                  ? 'text-[var(--color-ink)] font-medium'
                  : 'text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]'
              }`}
            >
              {label}
            </Link>
          ))}
          <span className="h-4 w-px bg-[var(--color-border)]" aria-hidden="true" />
          <Link
            to="/upload"
            className={`text-sm font-medium px-3.5 py-1.5 rounded-md transition-colors ${
              isActive('/upload')
                ? 'bg-[var(--color-surface)] text-[var(--color-ink)] border border-[var(--color-border-strong)]'
                : 'bg-[var(--color-ink)] text-white hover:bg-[#2A2A27]'
            }`}
          >
            Analyze
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="md:hidden inline-flex items-center justify-center w-9 h-9 text-[var(--color-ink)] hover:bg-[var(--color-surface)] rounded-md transition-colors cursor-pointer"
          aria-controls="mobile-nav"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          {menuOpen ? (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="md:hidden bg-white border-b border-[var(--color-border)] px-5 py-3"
        >
          <ul className="divide-y divide-[var(--color-border)]">
            {NAV_LINKS.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  onClick={() => setMenuOpen(false)}
                  className={`block py-3 text-sm transition-colors ${
                    isActive(to)
                      ? 'text-[var(--color-ink)] font-medium'
                      : 'text-[var(--color-ink-secondary)]'
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
            <li className="pt-3 pb-1">
              <Link
                to="/upload"
                onClick={() => setMenuOpen(false)}
                className="block w-full text-center text-sm font-medium py-2.5 px-4 rounded-md bg-[var(--color-ink)] text-white"
              >
                Analyze ZIP
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}

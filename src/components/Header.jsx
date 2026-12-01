'use client';

import { useEffect, useState } from 'react';
import { navLinks } from '@/constants/content';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 60;
      setScrolled(isScrolled);
      if (!isScrolled) setMenuOpen(false);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[999] px-4 sm:px-8 pt-4 sm:pt-5 pointer-events-none">
      <div className="w-[min(100%-0.5rem,1320px)] mx-auto flex items-center justify-end">
        {/* Top State (Desktop): Nav Links + Transparent White Icons */}
        {!scrolled && (
          <div className="pointer-events-auto hidden md:flex items-center gap-7 text-white">
            <nav aria-label="Primary" className="flex items-center gap-6 text-sm font-medium text-white/90">
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="hover:text-amber-300 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2.5">
              {/* Email Icon (transparent white square) */}
              <a
                href="mailto:sagargupta@example.com"
                aria-label="Email Sagar Gupta"
                title="Email"
                className="w-8 h-8 rounded-md bg-transparent text-white hover:text-amber-300 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-5 h-5">
                  <rect x="3" y="4" width="18" height="16" rx="2.5" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4 6 8 6 8-6" />
                </svg>
              </a>

              {/* LinkedIn Icon (transparent white square) */}
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                title="LinkedIn"
                className="w-8 h-8 rounded-md bg-transparent text-white hover:text-amber-300 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-5 h-5">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" />
                </svg>
              </a>
            </div>
          </div>
        )}

        {/* Scrolled State (or Mobile): Compact Right-End "Menu ≡" Trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          className={`pointer-events-auto items-center gap-2.5 px-4 py-2 rounded-full text-sm font-medium text-white bg-black/70 backdrop-blur-md border border-white/15 hover:bg-black/90 transition-all duration-300 ${
            scrolled ? 'flex' : 'flex md:hidden'
          }`}
        >
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
          <span className="flex flex-col justify-center gap-1 w-4">
            <span
              className={`block h-0.5 w-full bg-white transition-transform duration-200 ${
                menuOpen ? 'rotate-45 translate-y-[3px]' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-full bg-white transition-opacity duration-200 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-0.5 w-full bg-white transition-transform duration-200 ${
                menuOpen ? '-rotate-45 -translate-y-[3px]' : ''
              }`}
            />
          </span>
        </button>
      </div>

      {/* Dropdown Menu */}
      {menuOpen && (
        <div className="pointer-events-auto w-[min(100%-0.5rem,1320px)] mx-auto flex justify-end mt-2.5">
          <div className="w-60 bg-zinc-950/95 backdrop-blur-xl border border-white/15 rounded-2xl p-4 shadow-2xl text-white">
            <nav className="flex flex-col divide-y divide-white/10">
              {navLinks.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-semibold text-white hover:text-amber-300 py-3 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3 pt-3 mt-1 border-t border-white/10">
              <a
                href="mailto:sagargupta@example.com"
                aria-label="Email Sagar Gupta"
                className="w-8 h-8 rounded-md text-white hover:text-amber-300 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-5 h-5">
                  <rect x="3" y="4" width="18" height="16" rx="2.5" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="m4 6 8 6 8-6" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-md text-white hover:text-amber-300 hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="w-5 h-5">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

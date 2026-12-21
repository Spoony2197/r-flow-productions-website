import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { LOGO_SRC, NAV_ITEMS } from '../data/site';
import BookLink from './ui/BookLink';

const SCROLL_THRESHOLD = 24;

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => setIsMenuOpen(false), [pathname, hash]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMenuOpen]);

  // Only the home hero is dark enough for the logo to sit on a clear bar.
  const isSolid = isScrolled || isMenuOpen || pathname !== '/';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 text-surface-cream transition-colors duration-300 ${
        isSolid ? 'bg-night' : 'bg-gradient-to-b from-night/80 to-transparent'
      }`}
    >
      <div className="shell flex h-[72px] items-center justify-between gap-4">
        <Link to="/" aria-label="R Flow Productions home" className="shrink-0">
          <img src={LOGO_SRC} alt="R Flow Productions" width={487} height={132} className="h-8 w-auto md:h-9" />
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              aria-current={pathname === to ? 'page' : undefined}
              className="py-3 font-semibold underline-offset-8 hover:underline aria-[current=page]:underline"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <BookLink size="small" />
          <button
            type="button"
            className="grid h-11 w-11 place-items-center md:hidden"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav id="mobile-menu" aria-label="Mobile" className="shell flex flex-col bg-night pb-8 pt-2 md:hidden">
          {NAV_ITEMS.map(({ label, to }) => (
            <Link key={to} to={to} onClick={() => setIsMenuOpen(false)} className="font-display py-3 text-4xl">
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Header;

import React, { useState } from 'react';
import { RpMonogram } from './BrandMark';
import { RouteView } from '../utils/portfolio';

interface HeaderProps {
  currentRoute: RouteView;
  onNavigate: (path: string) => void;
}

/**
 * Strict 3-Zone Top Bar Contract (frontend-design §2):
 * [Zone 1: Raihan Patel (HOME)] — [Zone 2: Book, Work, About, Experience, Writing] — [Zone 3: Contact]
 */
export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryDesktopLinks = [
    {
      label: 'Book',
      path: '/ai-library',
      active: currentRoute.page === 'book' || currentRoute.page === 'book-reader'
    },
    {
      label: 'Work',
      path: '/work',
      active:
        currentRoute.page === 'work-index' ||
        currentRoute.page === 'case-study' ||
        currentRoute.page === 'cybersecurity-lab'
    },
    {
      label: 'About',
      path: '/about',
      active: currentRoute.page === 'about'
    },
    {
      label: 'Experience',
      path: '/experience',
      active:
        currentRoute.page === 'experience' ||
        currentRoute.page === 'certifications' ||
        currentRoute.page === 'cv-centre' ||
        currentRoute.page === 'employer-route'
    },
    {
      label: 'Writing',
      path: '/writing',
      active: currentRoute.page === 'insights'
    }
  ];

  const mobileDestinations = [
    { label: 'Home & Launch Stage', path: '/', active: currentRoute.page === 'home' },
    {
      label: 'Read Complete Book Online (170 Pages)',
      path: '/book/read',
      active: currentRoute.page === 'book-reader'
    },
    {
      label: 'The Foundations of Modern AI (Book Overview)',
      path: '/ai-library',
      active: currentRoute.page === 'book'
    },
    {
      label: 'Work & Flagship Systems',
      path: '/work',
      active: currentRoute.page === 'work-index' || currentRoute.page === 'case-study'
    },
    {
      label: 'Cybersecurity Lab',
      path: '/cybersecurity-lab',
      active: currentRoute.page === 'cybersecurity-lab'
    },
    { label: 'About Raihan Patel', path: '/about', active: currentRoute.page === 'about' },
    {
      label: 'Experience Timeline',
      path: '/experience',
      active: currentRoute.page === 'experience'
    },
    {
      label: 'Writing & Technical Essays',
      path: '/writing',
      active: currentRoute.page === 'insights'
    },
    {
      label: 'Direct Contact',
      path: '/contact',
      active: currentRoute.page === 'hire'
    }
  ];

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/10 bg-[#050914]/95 text-white backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark (HOME) */}
          <a
            href="/"
            onClick={(e) => handleNav(e, '/')}
            className="inline-flex items-center gap-2 sm:gap-3 text-sm sm:text-lg font-bold tracking-tight text-white hover:text-[#38BDF8] transition-colors whitespace-nowrap shrink-0"
          >
            <RpMonogram size={28} />
            <span>Raihan Patel</span>
          </a>

          {/* Zone 2: Focused single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-9 text-sm font-medium"
          >
            {primaryDesktopLinks.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNav(e, item.path)}
                aria-current={item.active ? 'page' : undefined}
                className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  item.active
                    ? 'text-white font-semibold border-[#E5A93C]'
                    : 'text-slate-300 border-transparent hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action (Contact) + Mobile Drawer Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center justify-center min-h-[36px] sm:min-h-[38px] px-3 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold text-[#F5C156] border border-[#E5A93C]/80 bg-[#E5A93C]/10 hover:bg-[#E5A93C] hover:text-[#050914] transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-directory-drawer"
              className="md:hidden inline-flex items-center justify-center min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 border border-white/20 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {mobileMenuOpen ? 'Close' : 'Menu'}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-directory-drawer"
            aria-label="Site destinations"
            className="md:hidden border-t border-white/10 py-4 bg-[#050914]"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {mobileDestinations.map((route) => (
                <a
                  key={route.path}
                  href={route.path}
                  onClick={(e) => handleNav(e, route.path)}
                  className={`px-3.5 py-2.5 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap truncate ${
                    route.active
                      ? 'bg-[#E5A93C] text-[#050914] font-semibold border-[#E5A93C]'
                      : 'bg-[#0B1326] text-slate-200 border-white/10 hover:border-[#38BDF8]'
                  }`}
                >
                  {route.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

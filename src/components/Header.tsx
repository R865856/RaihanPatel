import React, { useState } from 'react';
import { RpMonogram } from './BrandMark';
import { RouteView } from '../utils/portfolio';

interface HeaderProps {
  currentRoute: RouteView;
  onNavigate: (path: string) => void;
}

/**
 * Strict 3-Zone Top Bar Contract (frontend-design §2) mapped to the 6 focused destinations:
 * [Zone 1: Raihan Patel (HOME)] — [Zone 2: About, Work, Experience, Writing] — [Zone 3: Contact]
 */
export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryDesktopLinks = [
    {
      label: 'About',
      path: '/about',
      active: currentRoute.page === 'about'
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
      active: currentRoute.page === 'insights' || currentRoute.page === 'book'
    }
  ];

  const mobileDestinations = [
    { label: '01. Home', path: '/', active: currentRoute.page === 'home' },
    { label: '02. About', path: '/about', active: currentRoute.page === 'about' },
    {
      label: '03. Work & Case Studies',
      path: '/work',
      active: currentRoute.page === 'work-index' || currentRoute.page === 'case-study'
    },
    {
      label: '04. Experience & Timeline',
      path: '/experience',
      active: currentRoute.page === 'experience'
    },
    {
      label: '05. Writing & Ideas',
      path: '/writing',
      active: currentRoute.page === 'insights'
    },
    {
      label: '06. Contact',
      path: '/contact',
      active: currentRoute.page === 'hire'
    },
    {
      label: 'Book & Python 3.12 Labs',
      path: '/ai-library',
      active: currentRoute.page === 'book'
    },
    {
      label: 'Cybersecurity Lab',
      path: '/cybersecurity-lab',
      active: currentRoute.page === 'cybersecurity-lab'
    }
  ];

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark (HOME) */}
          <a
            href="/"
            onClick={(e) => handleNav(e, '/')}
            className="inline-flex items-center gap-3 text-base sm:text-lg font-bold tracking-tight text-[#0F172A] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
          >
            <RpMonogram size={30} />
            <span>Raihan Patel</span>
          </a>

          {/* Zone 2: Focused single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-10 text-sm font-medium"
          >
            {primaryDesktopLinks.map((item) => (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNav(e, item.path)}
                aria-current={item.active ? 'page' : undefined}
                className={`py-5 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                  item.active
                    ? 'text-[#0F172A] font-semibold border-[#1D4ED8]'
                    : 'text-[#475569] border-transparent hover:text-[#0F172A]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action (Contact) + Mobile Drawer Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="btn-primary text-xs sm:text-sm px-4 py-2 min-h-[40px]"
            >
              Contact
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-directory-drawer"
              className="md:hidden btn-secondary text-xs px-3 py-2 min-h-[40px]"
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
            className="md:hidden border-t border-[#E2E8F0] py-4 bg-white"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {mobileDestinations.map((route) => (
                <a
                  key={route.path}
                  href={route.path}
                  onClick={(e) => handleNav(e, route.path)}
                  className={`px-3.5 py-2.5 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap truncate ${
                    route.active
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0] hover:border-[#0F172A]'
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

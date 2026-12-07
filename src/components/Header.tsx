import React, { useState } from 'react';
import { RpMonogram } from './BrandMark';
import { RouteView } from '../utils/portfolio';

interface HeaderProps {
  currentRoute: RouteView;
  onNavigate: (path: string) => void;
}

/**
 * Strict 3-Zone Top Bar Contract (frontend-design §2):
 * [Zone 1: Brand title, one line] — [Zone 2: 5 concise nav links, 1-2 words, single-line] — [Zone 3: 1 primary action]
 */
export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const primaryDesktopLinks = [
    {
      label: 'Products',
      path: '/projects',
      active: currentRoute.page === 'work-index' || currentRoute.page === 'case-study'
    },
    {
      label: 'AI Library',
      path: '/ai-library',
      active: currentRoute.page === 'book'
    },
    {
      label: 'Security Lab',
      path: '/cybersecurity-lab',
      active: currentRoute.page === 'cybersecurity-lab'
    },
    {
      label: 'Company',
      path: '/about',
      active:
        currentRoute.page === 'about' ||
        currentRoute.page === 'experience' ||
        currentRoute.page === 'certifications' ||
        currentRoute.page === 'insights'
    },
    {
      label: 'Career Studio',
      path: '/career',
      active:
        currentRoute.page === 'cv-centre' || currentRoute.page === 'employer-route'
    }
  ];

  const allArchitectureRoutes = [
    { label: '01. Overview', path: '/', active: currentRoute.page === 'home' },
    { label: '02. Company & Journey', path: '/about', active: currentRoute.page === 'about' },
    {
      label: '03. Products & PostForge AI',
      path: '/projects',
      active: currentRoute.page === 'work-index' || currentRoute.page === 'case-study'
    },
    {
      label: '04. Security & Network Lab',
      path: '/cybersecurity-lab',
      active: currentRoute.page === 'cybersecurity-lab'
    },
    {
      label: '05. AI Library & Book',
      path: '/ai-library',
      active: currentRoute.page === 'book'
    },
    {
      label: '06. Experience Matrix',
      path: '/experience',
      active: currentRoute.page === 'experience'
    },
    {
      label: '07. Credentials & Awards',
      path: '/certifications',
      active: currentRoute.page === 'certifications'
    },
    {
      label: '08. Research & Notes',
      path: '/insights',
      active: currentRoute.page === 'insights'
    },
    {
      label: '09. Career & CV Studio',
      path: '/career',
      active:
        currentRoute.page === 'cv-centre' || currentRoute.page === 'employer-route'
    },
    {
      label: '10. Direct Contact',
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
    <header className="no-print sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="/"
            onClick={(e) => handleNav(e, '/')}
            className="inline-flex items-center gap-3 text-base sm:text-lg font-bold tracking-tight text-[#0F172A] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
          >
            <RpMonogram size={30} />
            <span>Raihan Patel</span>
          </a>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium"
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

          {/* Zone 3: 1 Primary Action on Desktop (+ Mobile Directory Toggle on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="btn-primary text-xs sm:text-sm px-4 py-2 min-h-[40px]"
            >
              Get in Touch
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
            aria-label="Complete platform directory"
            className="md:hidden border-t border-[#E2E8F0] py-4 bg-white"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {allArchitectureRoutes.map((route) => (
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

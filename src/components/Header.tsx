import React, { useState } from 'react';
import { BrandMark } from './BrandMark';
import { profileData, RouteView } from '../utils/portfolio';

interface HeaderProps {
  currentRoute: RouteView;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentRoute, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const isWorkActive =
    currentRoute.page === 'work-index' ||
    currentRoute.page === 'case-study' ||
    currentRoute.page === 'employer-route';
  const isBookActive = currentRoute.page === 'book';
  const isCvActive = currentRoute.page === 'cv-centre';
  const isHireActive = currentRoute.page === 'hire';

  return (
    <header className="no-print border-b border-[#192D32]/20 bg-[#F7F3E8]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#14545A] focus:text-white focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to main content
      </a>

      {/* Strict 3-zone Top Bar Contract on Desktop; compact mobile bar */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="inline-flex items-center gap-2.5 text-[#192D32] font-serif-editorial font-bold text-xl tracking-tight whitespace-nowrap shrink-0 min-h-[44px]"
        >
          <BrandMark size={24} />
          <span>{profileData.publicBrandName}</span>
        </a>

        {/* Zone 2: Primary Navigation Links (Work, Book, CVs, Hire) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-base font-sans-ui"
        >
          <a
            href="/work"
            onClick={(e) => handleNav(e, '/work')}
            aria-current={isWorkActive ? 'page' : undefined}
            className={`min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              isWorkActive
                ? 'border-[#934825] font-semibold text-[#192D32]'
                : 'border-transparent text-[#192D32] hover:border-[#934825]/60'
            }`}
          >
            Work
          </a>
          <a
            href="/book"
            onClick={(e) => handleNav(e, '/book')}
            aria-current={isBookActive ? 'page' : undefined}
            className={`min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              isBookActive
                ? 'border-[#934825] font-semibold text-[#192D32]'
                : 'border-transparent text-[#192D32] hover:border-[#934825]/60'
            }`}
          >
            Book
          </a>
          <a
            href="/cv"
            onClick={(e) => handleNav(e, '/cv')}
            aria-current={isCvActive ? 'page' : undefined}
            className={`min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              isCvActive
                ? 'border-[#934825] font-semibold text-[#192D32]'
                : 'border-transparent text-[#192D32] hover:border-[#934825]/60'
            }`}
          >
            CVs
          </a>
          <a
            href="/hire"
            onClick={(e) => handleNav(e, '/hire')}
            aria-current={isHireActive ? 'page' : undefined}
            className={`min-h-[44px] inline-flex items-center whitespace-nowrap shrink-0 border-b-2 transition-colors ${
              isHireActive
                ? 'border-[#934825] font-semibold text-[#192D32]'
                : 'border-transparent text-[#192D32] hover:border-[#934825]/60'
            }`}
          >
            Hire
          </a>
        </nav>

        {/* Zone 3: Single Primary Action on Desktop + Mobile Menu Button on Phone */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/hire"
            onClick={(e) => handleNav(e, '/hire')}
            className="hidden sm:inline-flex btn-primary text-sm py-2 px-4 whitespace-nowrap shrink-0"
          >
            Invite to interview
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-primary-menu"
            className="md:hidden inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-[6px] border border-[#192D32] text-[#192D32] font-sans-ui font-semibold text-sm whitespace-nowrap"
          >
            {mobileMenuOpen ? 'Close menu' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Accessible Mobile Navigation Panel */}
      {mobileMenuOpen && (
        <nav
          id="mobile-primary-menu"
          aria-label="Mobile primary navigation"
          className="md:hidden border-t border-[#192D32]/20 bg-[#EFE9D8] px-4 py-3"
        >
          <ul className="flex flex-col gap-1">
            <li>
              <a
                href="/work"
                onClick={(e) => handleNav(e, '/work')}
                aria-current={isWorkActive ? 'page' : undefined}
                className={`flex items-center justify-between min-h-[44px] px-3 py-2 font-semibold ${
                  isWorkActive ? 'bg-[#192D32] text-[#F7F3E8]' : 'text-[#192D32]'
                }`}
              >
                <span>Work &amp; Case Studies</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
            <li>
              <a
                href="/book"
                onClick={(e) => handleNav(e, '/book')}
                aria-current={isBookActive ? 'page' : undefined}
                className={`flex items-center justify-between min-h-[44px] px-3 py-2 font-semibold ${
                  isBookActive ? 'bg-[#192D32] text-[#F7F3E8]' : 'text-[#192D32]'
                }`}
              >
                <span>Book: The Foundations of Modern AI</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
            <li>
              <a
                href="/cv"
                onClick={(e) => handleNav(e, '/cv')}
                aria-current={isCvActive ? 'page' : undefined}
                className={`flex items-center justify-between min-h-[44px] px-3 py-2 font-semibold ${
                  isCvActive ? 'bg-[#192D32] text-[#F7F3E8]' : 'text-[#192D32]'
                }`}
              >
                <span>CV Centre</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
            <li>
              <a
                href="/hire"
                onClick={(e) => handleNav(e, '/hire')}
                aria-current={isHireActive ? 'page' : undefined}
                className={`flex items-center justify-between min-h-[44px] px-3 py-2 font-semibold ${
                  isHireActive ? 'bg-[#14545A] text-white' : 'text-[#14545A]'
                }`}
              >
                <span>Hire / Invite to interview</span>
                <span aria-hidden="true">→</span>
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
};

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
  parsePortfolioRoute,
  RouteView,
  getCaseStudyBySlug,
  resolveCvVersion,
  getEmployerRouteById
} from './utils/portfolio';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { BookView } from './components/BookView';
import { EmployerRouteView } from './components/EmployerRouteView';
import { WorkIndexView, CaseStudyDetailView } from './components/WorkViews';
import { CvCentreView } from './components/CvCentreView';
import { HireView } from './components/HireView';

function computeDocumentTitle(route: RouteView): string {
  switch (route.page) {
    case 'home':
      return 'Raihan Patel — Cybersecurity, IT Support & AI Portfolio (Manchester, UK)';
    case 'book':
      return 'The Foundations of Modern AI (Dec 2026 Edition) — Raihan Patel';
    case 'work-index':
      return 'Work, Academic Labs & Qualifications — Raihan Patel';
    case 'case-study': {
      const cs = getCaseStudyBySlug(route.slug);
      return cs
        ? `${cs.title} Case Study — Raihan Patel`
        : 'Case Study — Raihan Patel';
    }
    case 'employer-route': {
      const er = getEmployerRouteById(route.routeId);
      return `${er.headline} — Raihan Patel`;
    }
    case 'cv-centre': {
      if (route.selectedCvId) {
        const { cv } = resolveCvVersion(route.selectedCvId);
        if (cv) {
          return `${cv.title}${route.textOnly ? ' (Text-Only)' : ''}`;
        }
      }
      return 'CV Centre — Raihan Patel';
    }
    case 'hire':
      return 'Invite Raihan Patel to Interview — Manchester, UK';
    default:
      return 'Raihan Patel — Manchester, UK';
  }
}

export default function App() {
  const [route, setRoute] = useState<RouteView>(() =>
    parsePortfolioRoute(window.location.pathname, window.location.search)
  );

  useEffect(() => {
    const handlePopState = () => {
      setRoute(
        parsePortfolioRoute(window.location.pathname, window.location.search)
      );
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = computeDocumentTitle(route);
  }, [route]);

  const handleNavigate = useCallback((targetHref: string) => {
    const url = new URL(targetHref, window.location.origin);
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
    const nextRoute = parsePortfolioRoute(url.pathname, url.search);
    setRoute(nextRoute);

    // If navigating to a specific book chapter, BookView scrolls to the reader; otherwise scroll to top
    if (!(nextRoute.page === 'book' && nextRoute.chapterId)) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F3E8] text-[#192D32]">
      <Header currentRoute={route} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {route.page === 'home' && <HomeView onNavigate={handleNavigate} />}

        {route.page === 'book' && (
          <BookView
            editionId={route.editionId}
            initialChapterId={route.chapterId}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'employer-route' && (
          <EmployerRouteView
            routeId={route.routeId}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'work-index' && (
          <WorkIndexView onNavigate={handleNavigate} />
        )}

        {route.page === 'case-study' && (
          <CaseStudyDetailView
            slug={route.slug}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'cv-centre' && (
          <CvCentreView
            selectedCvId={route.selectedCvId}
            textOnly={route.textOnly}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'hire' && (
          <HireView
            prefillRole={route.prefillRole}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

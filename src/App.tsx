/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { parsePortfolioRoute, RouteView } from './utils/portfolio';
import { applyRouteSeoToDocument } from './utils/seo';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { BookView } from './components/BookView';
import { CompleteBookReaderView } from './components/CompleteBookReaderView';
import { EmployerRouteView } from './components/EmployerRouteView';
import { WorkIndexView, CaseStudyDetailView } from './components/WorkViews';
import { CvCentreView } from './components/CvCentreView';
import { HireView } from './components/HireView';
import {
  AboutJourneyView,
  CybersecurityLabView,
  ExperienceView,
  CertificationsAchievementsView,
  InsightsView,
  NotFoundView
} from './components/BrandArchitectureViews';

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
    applyRouteSeoToDocument(route);
  }, [route]);

  const handleNavigate = useCallback((targetHref: string) => {
    const url = new URL(targetHref, window.location.origin);
    window.history.pushState({}, '', `${url.pathname}${url.search}${url.hash}`);
    const nextRoute = parsePortfolioRoute(url.pathname, url.search);
    setRoute(nextRoute);

    if (!(nextRoute.page === 'book' && nextRoute.chapterId)) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }, []);

  const handleJumpToBookChapter = useCallback(
    (chapterId: string) => {
      handleNavigate(`/ai-library?chapter=${encodeURIComponent(chapterId)}`);
    },
    [handleNavigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0F172A] selection:bg-[#1D4ED8] selection:text-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[#0F172A] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg"
      >
        Skip to main content
      </a>

      <Header currentRoute={route} onNavigate={handleNavigate} />

      <main id="main-content" className="flex-1">
        {route.page === 'home' && (
          <HomeView
            onNavigate={handleNavigate}
            onJumpToBookChapter={handleJumpToBookChapter}
          />
        )}

        {route.page === 'about' && (
          <AboutJourneyView onNavigate={handleNavigate} />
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

        {route.page === 'cybersecurity-lab' && (
          <CybersecurityLabView onNavigate={handleNavigate} />
        )}

        {route.page === 'book' && (
          <BookView
            editionId={route.editionId}
            initialChapterId={route.chapterId}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'book-reader' && (
          <CompleteBookReaderView
            initialPageNumber={route.pageNumber}
            initialSearchQuery={route.searchQuery}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'experience' && (
          <ExperienceView onNavigate={handleNavigate} />
        )}

        {route.page === 'certifications' && (
          <CertificationsAchievementsView onNavigate={handleNavigate} />
        )}

        {route.page === 'insights' && (
          <InsightsView
            articleSlug={route.articleSlug}
            onNavigate={handleNavigate}
          />
        )}

        {route.page === 'employer-route' && (
          <EmployerRouteView
            routeId={route.routeId}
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

        {route.page === 'not-found' && (
          <NotFoundView
            attemptedPath={route.attemptedPath}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

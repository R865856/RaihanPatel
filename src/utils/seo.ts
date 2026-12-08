import {
  RouteView,
  profileData,
  getCaseStudyBySlug,
  getInsightBySlug,
  resolveCvVersion,
  getEmployerRouteById,
  bookEditions
} from './portfolio';

export interface RouteSeoMetadata {
  title: string;
  description: string;
  canonicalPath: string;
  robots: 'index, follow' | 'noindex, nofollow';
  ogType: 'website' | 'article' | 'book' | 'profile';
  jsonLd: Record<string, unknown>;
}

const BASE_URL = 'https://raihan-patel-ten.vercel.app';
const DEFAULT_OG_IMAGE = `${BASE_URL}/og-preview.svg`;

export function getRouteSeoMetadata(route: RouteView): RouteSeoMetadata {
  const personNode = {
    '@type': 'Person',
    '@id': `${BASE_URL}/#person`,
    name: 'Raihan Patel',
    url: `${BASE_URL}/`,
    jobTitle:
      'Cybersecurity Student, Founder of PostForge AI & Author of The Foundations of Modern AI',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Manchester',
      addressCountry: 'GB'
    },
    sameAs: [
      'https://github.com/SalamCircle/postforge-ai',
      'https://www.linkedin.com/in/raihan-p-742725202/'
    ]
  };

  switch (route.page) {
    case 'home':
      return {
        title:
          'Raihan Patel — Cybersecurity Student, Founder of PostForge AI & Author',
        description:
          'Official personal technology brand of Raihan Patel in Manchester, UK. Cybersecurity student at UCEN Manchester, Founder of PostForge AI, and Author of The Foundations of Modern AI.',
        canonicalPath: '/',
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            personNode,
            {
              '@type': 'WebSite',
              '@id': `${BASE_URL}/#website`,
              url: `${BASE_URL}/`,
              name: 'Raihan Patel — The Evidence Line',
              description: profileData.brandPhilosophy,
              publisher: { '@id': `${BASE_URL}/#person` }
            }
          ]
        }
      };

    case 'about':
      return {
        title: 'About & My Journey — Raihan Patel (Manchester, UK)',
        description:
          'From moving to the UK in 2023 and earning a BTEC Triple Distinction (DDD) at The Manchester College to studying FdSc Cyber Security at UCEN Manchester and founding PostForge AI.',
        canonicalPath: '/about',
        robots: 'index, follow',
        ogType: 'profile',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          mainEntity: personNode,
          url: `${BASE_URL}/about`
        }
      };

    case 'work-index':
      return {
        title: 'Projects & Technical Case Studies — Raihan Patel',
        description:
          'Inspect verified software projects by Raihan Patel: PostForge AI automated publishing, EY Smart Futures live prototypes (EcoGlow & MealMind AI), ConnectMuslim, and UCEN Cyber Labs.',
        canonicalPath: '/projects',
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Projects & Case Studies — Raihan Patel',
          url: `${BASE_URL}/projects`,
          author: personNode
        }
      };

    case 'case-study': {
      const cs = getCaseStudyBySlug(route.slug);
      if (!cs) {
        return {
          title: '404 — Project Not Found | Raihan Patel',
          description: 'The requested project case study could not be found.',
          canonicalPath: '/projects',
          robots: 'noindex, nofollow',
          ogType: 'website',
          jsonLd: { '@context': 'https://schema.org', '@type': 'WebPage' }
        };
      }
      const isPostForge = cs.slug === 'postforge-ai';
      return {
        title: `${cs.title} — Flagship Case Study | Raihan Patel`,
        description: cs.summary,
        canonicalPath: `/projects/${cs.slug}`,
        robots: 'index, follow',
        ogType: 'article',
        jsonLd: isPostForge
          ? {
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'PostForge AI',
              applicationCategory: 'BusinessApplication',
              operatingSystem: 'Web, GitHub Actions',
              author: personNode,
              url: `${BASE_URL}/projects/postforge-ai`,
              codeRepository: 'https://github.com/SalamCircle/postforge-ai',
              description: cs.summary
            }
          : {
              '@context': 'https://schema.org',
              '@type': 'TechArticle',
              headline: cs.title,
              description: cs.summary,
              author: personNode,
              url: `${BASE_URL}/projects/${cs.slug}`
            }
      };
    }

    case 'cybersecurity-lab':
      return {
        title: 'Cybersecurity Lab — Defensive Threat Detection & Cisco Practice | Raihan Patel',
        description:
          'Interactive cybersecurity lab records by Raihan Patel: Cisco Packet Tracer network topologies, SSH v2 device hardening, API log forensics, and Docker diagnostics.',
        canonicalPath: '/cybersecurity-lab',
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Cybersecurity Lab — Raihan Patel',
          url: `${BASE_URL}/cybersecurity-lab`,
          author: personNode
        }
      };

    case 'book':
    case 'book-reader': {
      const book = bookEditions[0];
      const isFullReader = route.page === 'book-reader';
      const pageNum = isFullReader && route.pageNumber ? route.pageNumber : undefined;
      return {
        title: isFullReader
          ? `${ pageNum ? `Page ${pageNum} of 170 · ` : '' }Read Online: The Foundations of Modern AI (170 Pages) — Raihan Patel`
          : 'AI Library: The Foundations of Modern AI (170-Page Book & Python Labs) — Raihan Patel',
        description:
          'Read all 170 pages of The Foundations of Modern AI by Raihan Patel (Object-only reader-test edition · December 2026) directly online with full-book search, bookmarks, highlights, personal notes, and 6 Python 3.12.8 labs.',
        canonicalPath: isFullReader ? '/book/read' : '/ai-library',
        robots: 'index, follow',
        ogType: 'book',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Book',
          name: book.title,
          alternativeHeadline: book.subtitle,
          author: personNode,
          bookEdition: book.editionLine,
          numberOfPages: 170,
          inLanguage: 'en-GB',
          url: `${BASE_URL}${isFullReader ? '/book/read' : '/ai-library'}`,
          encoding: {
            '@type': 'MediaObject',
            contentUrl: `${BASE_URL}${book.pdfUrl}`,
            encodingFormat: 'application/pdf'
          }
        }
      };
    }

    case 'experience':
      return {
        title: 'Professional Experience & Academic Timeline — Raihan Patel',
        description:
          'Verified timeline of Raihan Patel’s commercial internships (EY Smart Futures), work experience (Accenture), entrepreneurial leadership (PostForge AI), and international Turing Scheme selection.',
        canonicalPath: '/experience',
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          name: 'Experience — Raihan Patel',
          mainEntity: personNode,
          url: `${BASE_URL}/experience`
        }
      };

    case 'certifications':
      return {
        title: 'Certifications, Qualifications & Achievements — Raihan Patel',
        description:
          'Verified academic qualifications (UCEN Manchester FdSc Cyber Security, BTEC Triple Distinction DDD), Cisco Networking Academy practice, Turing Scheme selection, and LinkedIn export importer.',
        canonicalPath: '/certifications',
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'Certifications & Achievements — Raihan Patel',
          url: `${BASE_URL}/certifications`,
          author: personNode
        }
      };

    case 'insights': {
      if (route.articleSlug) {
        const article = getInsightBySlug(route.articleSlug);
        if (article) {
          return {
            title: `${article.title} — Insights | Raihan Patel`,
            description: article.summary,
            canonicalPath: `/insights/${article.slug}`,
            robots: 'index, follow',
            ogType: 'article',
            jsonLd: {
              '@context': 'https://schema.org',
              '@type': 'TechArticle',
              headline: article.title,
              description: article.summary,
              datePublished: '2026-12-02',
              author: personNode,
              url: `${BASE_URL}/insights/${article.slug}`
            }
          };
        }
      }
      return {
        title: 'Technical Insights & Verification Notes — Raihan Patel',
        description:
          'Essays and engineering notes by Raihan Patel on three-stage publication verification, beginner AI literacy, Cisco Packet Tracer SSH verification, and PostgreSQL/Docker diagnostics.',
        canonicalPath: '/insights',
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Insights — Raihan Patel',
          url: `${BASE_URL}/insights`,
          author: personNode
        }
      };
    }

    case 'cv-centre': {
      if (route.selectedCvId) {
        const { cv } = resolveCvVersion(route.selectedCvId);
        if (cv) {
          return {
            title: `${cv.title}${route.textOnly ? ' (Text-Only)' : ''} | Career & CV Centre`,
            description: cv.focusSummary,
            canonicalPath: `/cv/${cv.id}`,
            robots: 'index, follow',
            ogType: 'profile',
            jsonLd: {
              '@context': 'https://schema.org',
              '@type': 'WebPage',
              name: cv.title,
              description: cv.focusSummary,
              url: `${BASE_URL}/cv/${cv.id}`
            }
          };
        }
      }
      return {
        title: 'Career & CV Centre — Role-Specific CVs & Evidence Routes | Raihan Patel',
        description:
          'Inspect or print role-specific CVs for Raihan Patel across IT Support & Service Desk, Cybersecurity, Apprenticeships, and AI Applications in Manchester, UK.',
        canonicalPath: '/career',
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: 'Career & CV Centre — Raihan Patel',
          url: `${BASE_URL}/career`
        }
      };
    }

    case 'employer-route': {
      const er = getEmployerRouteById(route.routeId);
      return {
        title: `${er.headline} — Employer Evidence Route | Raihan Patel`,
        description: er.lead,
        canonicalPath: er.slug,
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: er.headline,
          description: er.lead,
          url: `${BASE_URL}${er.slug}`
        }
      };
    }

    case 'hire':
      return {
        title: 'Contact & Interview Invitations — Raihan Patel (Manchester, UK)',
        description:
          'Contact Raihan Patel directly at patelraihan06@gmail.com or prepare a structured interview invitation. Confirmed Wednesday–Sunday availability in Manchester, UK.',
        canonicalPath: '/contact',
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'ContactPage',
          name: 'Contact Raihan Patel',
          url: `${BASE_URL}/contact`,
          mainEntity: personNode
        }
      };

    case 'not-found':
      return {
        title: '404 — Page Not Found | Raihan Patel',
        description:
          'The requested URL was not found on Raihan Patel’s website. Explore the Evidence Line, AI Library, Projects, Cybersecurity Lab, or CV Centre.',
        canonicalPath: route.attemptedPath,
        robots: 'noindex, nofollow',
        ogType: 'website',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: '404 — Page Not Found'
        }
      };
  }
}

export function applyRouteSeoToDocument(route: RouteView): RouteSeoMetadata {
  const meta = getRouteSeoMetadata(route);
  if (typeof document === 'undefined') {
    return meta;
  }

  document.title = meta.title;
  const fullCanonical = `${BASE_URL}${meta.canonicalPath}`;

  const setMetaAttr = (
    selector: string,
    attrName: 'name' | 'property',
    attrVal: string,
    content: string
  ) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attrName, attrVal);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMetaAttr('meta[name="description"]', 'name', 'description', meta.description);
  setMetaAttr('meta[name="robots"]', 'name', 'robots', meta.robots);
  setMetaAttr('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMetaAttr(
    'meta[property="og:description"]',
    'property',
    'og:description',
    meta.description
  );
  setMetaAttr('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
  setMetaAttr('meta[property="og:url"]', 'property', 'og:url', fullCanonical);
  setMetaAttr('meta[property="og:image"]', 'property', 'og:image', DEFAULT_OG_IMAGE);
  setMetaAttr('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMetaAttr(
    'meta[name="twitter:description"]',
    'name',
    'twitter:description',
    meta.description
  );
  setMetaAttr('meta[name="twitter:image"]', 'name', 'twitter:image', DEFAULT_OG_IMAGE);

  let canonicalEl = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]'
  );
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', fullCanonical);

  let scriptEl = document.getElementById('schema-jsonld');
  if (!scriptEl) {
    scriptEl = document.createElement('script');
    scriptEl.id = 'schema-jsonld';
    scriptEl.setAttribute('type', 'application/ld+json');
    document.head.appendChild(scriptEl);
  }
  scriptEl.textContent = JSON.stringify(meta.jsonLd);

  return meta;
}

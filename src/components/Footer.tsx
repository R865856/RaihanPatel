import React from 'react';
import { BrandMark } from './BrandMark';
import { profileData } from '../utils/portfolio';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="no-print border-t border-[#192D32]/20 bg-[#EFE9D8] text-[#192D32] mt-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#192D32]/15">
          {/* Col 1: Identity & Availability */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 font-serif-editorial font-bold text-xl">
              <BrandMark size={24} />
              <span>{profileData.publicBrandName}</span>
            </div>
            <p className="mt-3 text-base text-[#192D32] max-w-md">
              Based in {profileData.location}. Studying FdSc Cyber Security (Defensive Threat Detection) at UCEN Manchester.
            </p>
            <p className="mt-2 text-sm text-[#3A4F54]">
              Confirmed availability: <strong className="text-[#192D32]">{profileData.availability.days}</strong> · Next availability review by {profileData.availability.reviewByDisplay}.
            </p>
          </div>

          {/* Col 2: Direct Routes */}
          <div className="md:col-span-4">
            <h2 className="text-sm font-bold tracking-wide text-[#934825]">
              Employer &amp; Reader Routes
            </h2>
            <ul className="mt-3 space-y-2 text-base">
              <li>
                <a
                  href="/for/it-support"
                  onClick={(e) => handleNav(e, '/for/it-support')}
                  className="editorial-link inline-block py-1"
                >
                  I’m hiring for IT support
                </a>
              </li>
              <li>
                <a
                  href="/for/cybersecurity"
                  onClick={(e) => handleNav(e, '/for/cybersecurity')}
                  className="editorial-link inline-block py-1"
                >
                  I’m hiring for cybersecurity
                </a>
              </li>
              <li>
                <a
                  href="/for/ai"
                  onClick={(e) => handleNav(e, '/for/ai')}
                  className="editorial-link inline-block py-1"
                >
                  I’m interested in Raihan’s AI work
                </a>
              </li>
              <li>
                <a
                  href="/book"
                  onClick={(e) => handleNav(e, '/book')}
                  className="editorial-link inline-block py-1"
                >
                  Read The Foundations of Modern AI
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Direct Contact & Optional External Links */}
          <div className="md:col-span-3">
            <h2 className="text-sm font-bold tracking-wide text-[#934825]">
              Direct Contact
            </h2>
            <p className="mt-3 text-base font-semibold break-all">
              <a href={`mailto:${profileData.approvedEmail}`} className="editorial-link">
                {profileData.approvedEmail}
              </a>
            </p>
            <div className="mt-3">
              <a
                href="/hire"
                onClick={(e) => handleNav(e, '/hire')}
                className="editorial-link text-sm font-semibold"
              >
                Open interview invitation draft →
              </a>
            </div>

            <div className="mt-5 pt-4 border-t border-[#192D32]/15">
              <p className="text-xs text-[#3A4F54] mb-2">
                Optional external profiles (no account required to inspect this site):
              </p>
              <ul className="space-y-1.5 text-sm">
                {profileData.optionalFooterLinks.map((item) => (
                  <li key={item.url}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link"
                    >
                      {item.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm text-[#3A4F54]">
          <p>
            © 2026–2031 {profileData.publicBrandName} · Manchester, UK
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="/work" onClick={(e) => handleNav(e, '/work')} className="editorial-link">
              All Work
            </a>
            <span aria-hidden="true">·</span>
            <a href="/book" onClick={(e) => handleNav(e, '/book')} className="editorial-link">
              Book (/book)
            </a>
            <span aria-hidden="true">·</span>
            <a href="/cv" onClick={(e) => handleNav(e, '/cv')} className="editorial-link">
              CV Centre (/cv)
            </a>
            <span aria-hidden="true">·</span>
            <a href="/hire" onClick={(e) => handleNav(e, '/hire')} className="editorial-link">
              Hire (/hire)
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

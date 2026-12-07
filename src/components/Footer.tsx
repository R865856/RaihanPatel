import React from 'react';
import { RpMonogram, CheckingEndpointLink } from './BrandMark';
import { profile } from '../content/profile';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleInternalClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const mainDestinations = [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Work', path: '/work' },
    { label: 'Experience', path: '/experience' },
    { label: 'Writing & Ideas', path: '/writing' },
    { label: 'Contact', path: '/contact' }
  ];

  const deepArtifacts = [
    { label: 'PostForge AI Case Study', path: '/projects/postforge-ai' },
    { label: 'The Foundations of Modern AI (157p Book)', path: '/ai-library' },
    { label: 'Cybersecurity & Cisco Lab', path: '/cybersecurity-lab' },
    { label: 'Credentials & Qualifications', path: '/certifications' },
    { label: 'Role-Specific CV Archive (/cv)', path: '/cv' }
  ];

  return (
    <footer className="no-print border-t border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Column 1: Editorial Identity */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-3.5">
              <RpMonogram size={34} />
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                  Raihan Patel
                </p>
                <p className="text-xs font-medium text-[#475569]">
                  {profile.location} · Systems, Defensive Security &amp; Technical Authorship
                </p>
              </div>
            </div>

            <p className="font-serif italic text-lg text-[#0F172A] max-w-lg">
              “{profile.brandPhilosophy}”
            </p>

            <div className="pt-2 flex flex-wrap gap-x-6 gap-y-2">
              <CheckingEndpointLink
                href="https://github.com/SalamCircle/postforge-ai"
                label="GitHub (SalamCircle)"
                external
              />
              <CheckingEndpointLink
                href={profile.linkedinUrl}
                label="LinkedIn"
                external
              />
              <CheckingEndpointLink
                href={`mailto:${profile.email}`}
                label={profile.email}
                external
              />
            </div>
          </div>

          {/* Column 2: 6 Main Destinations */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#475569]">
              Destinations
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm font-medium">
              {mainDestinations.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleInternalClick(e, item.path)}
                    className="text-[#0F172A] hover:text-[#1D4ED8] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Primary Artifacts & Archives */}
          <div className="lg:col-span-3">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#475569]">
              Inspectable Archives
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {deepArtifacts.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleInternalClick(e, item.path)}
                    className="text-[#475569] hover:text-[#1D4ED8] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/assets/books/the-foundations-of-modern-ai-dec-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1D4ED8] hover:text-[#0F172A] transition-colors"
                >
                  Download Book PDF (157p) ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-[#E2E8F0] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            © {new Date().getFullYear()} Raihan Patel · Manchester, United Kingdom
          </p>
          <p>
            Verified primary evidence · Direct contact via {profile.email}
          </p>
        </div>
      </div>
    </footer>
  );
};

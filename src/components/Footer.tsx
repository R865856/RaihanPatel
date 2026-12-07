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

  const primaryArchitecture = [
    { label: '01. Overview', path: '/' },
    { label: '02. Company & Journey', path: '/about' },
    { label: '03. Products & PostForge AI', path: '/projects' },
    { label: '04. Security & Network Lab', path: '/cybersecurity-lab' },
    { label: '05. AI Library & Book Reader', path: '/ai-library' },
    { label: '06. Professional Experience', path: '/experience' },
    { label: '07. Credentials & Awards', path: '/certifications' },
    { label: '08. Research & Insights', path: '/insights' },
    { label: '09. Career & CV Studio', path: '/career' },
    { label: '10. Direct Contact', path: '/contact' }
  ];

  return (
    <footer className="no-print border-t border-[#E2E8F0] bg-[#F8FAFC] text-[#0F172A] mt-20">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Column 1: Master Brand Identity */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <RpMonogram size={36} />
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
                  Raihan Patel
                </p>
                <p className="text-xs font-medium text-[#475569]">
                  {profile.brandDirection} · {profile.location}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm font-semibold text-[#0F172A]">
              {profile.heroSubtitle}
            </p>
            <p className="mt-2 text-sm text-[#475569] max-w-md leading-relaxed">
              “{profile.brandPhilosophy}” — Engineered to represent my long-term work in defensive cybersecurity, AI-assisted software systems, and technical authorship from December 2026 through 2036.
            </p>

            <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
              <CheckingEndpointLink
                href={profile.githubUrl}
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

          {/* Column 2: Complete 10-Section Brand Architecture */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-xs font-bold tracking-wide text-[#0F172A]">
              Platform Directory
            </h2>
            <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
              {primaryArchitecture.map((item) => (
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
            </ul>
          </div>

          {/* Column 3: Direct Recruitment & Verification Shortcuts */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-xs font-bold tracking-wide text-[#0F172A]">
              Verification &amp; Partner Routes
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="/for/cybersecurity"
                  onClick={(e) => handleInternalClick(e, '/for/cybersecurity')}
                  className="text-[#475569] hover:text-[#1D4ED8] transition-colors"
                >
                  For Cybersecurity &amp; SOC Teams
                </a>
              </li>
              <li>
                <a
                  href="/for/it-support"
                  onClick={(e) => handleInternalClick(e, '/for/it-support')}
                  className="text-[#475569] hover:text-[#1D4ED8] transition-colors"
                >
                  For IT Support &amp; Operations Teams
                </a>
              </li>
              <li>
                <a
                  href="/for/ai"
                  onClick={(e) => handleInternalClick(e, '/for/ai')}
                  className="text-[#475569] hover:text-[#1D4ED8] transition-colors"
                >
                  For AI &amp; Software Teams
                </a>
              </li>
              <li>
                <a
                  href="/cv"
                  onClick={(e) => handleInternalClick(e, '/cv')}
                  className="text-[#475569] hover:text-[#1D4ED8] transition-colors"
                >
                  Interactive CV Studio (/cv)
                </a>
              </li>
              <li>
                <a
                  href="/assets/books/the-foundations-of-modern-ai-dec-2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1D4ED8] hover:text-[#0F172A] transition-colors"
                >
                  Direct Book PDF (157p / 14.3 MB) ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#E2E8F0] pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            © {new Date().getFullYear()} Raihan Patel · Content &amp; external links verified {profile.lastVerifiedDate}.
          </p>
          <p>
            Zero analytics cookies or third-party trackers · Direct contact via {profile.email}.
          </p>
        </div>
      </div>
    </footer>
  );
};

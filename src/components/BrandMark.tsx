import React from 'react';

interface BrandMarkProps {
  size?: 16 | 24 | 28;
  className?: string;
}

/**
 * Original inline SVG mark for Raihan Patel ("The Evidence Line & Checking Margin").
 * Two parallel vertical strokes suggest a structured spine;
 * one horizontal Evidence Line steps out from the right spine and terminates in a verified square node.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ size = 24, className = '' }) => {
  if (size === 16) {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <path
          d="M3.5 2.5V13.5M7 2.5V13.5"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="square"
        />
        <path
          d="M7 8H11.5"
          stroke="#1D4ED8"
          strokeWidth="1.6"
          strokeLinecap="square"
        />
        <rect x="11.2" y="6.4" width="3.2" height="3.2" fill="#0F172A" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M5 3.5V20.5M10 3.5V20.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <path
        d="M10 12H16.5"
        stroke="#1D4ED8"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <rect x="16.5" y="9.75" width="4.5" height="4.5" fill="#0F172A" />
    </svg>
  );
};

/**
 * Precision Corporate Monogram:
 * Deep Slate (#0F172A) architectural square with crisp White (#FFFFFF) RP geometry
 * and Enterprise Cobalt (#3B82F6) verification node.
 */
export const RpMonogram: React.FC<{ size?: number; className?: string }> = ({
  size = 32,
  className = ''
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={`shrink-0 rounded-lg ${className}`}
  >
    <rect x="0.75" y="0.75" width="38.5" height="38.5" rx="7" fill="#0F172A" stroke="#1E293B" strokeWidth="1.5" />
    {/* Geometric R */}
    <path
      d="M9.5 11V28M9.5 11H16.2C18.5 11 19.8 12.4 19.8 14.6C19.8 16.8 18.5 18.2 16.2 18.2H9.5M15 18.2L20.2 28"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    {/* Geometric P */}
    <path
      d="M24.2 11V28M24.2 11H30C32.3 11 33.6 12.4 33.6 14.6C33.6 16.8 32.3 18.2 30 18.2H24.2"
      stroke="#FFFFFF"
      strokeWidth="2.2"
      strokeLinecap="square"
      strokeLinejoin="miter"
    />
    {/* The Evidence Line & Verified Node */}
    <path d="M9.5 32.5H28.5" stroke="#3B82F6" strokeWidth="2" strokeLinecap="square" />
    <rect x="28.5" y="30.25" width="4.5" height="4.5" fill="#60A5FA" />
  </svg>
);

interface CheckingEndpointLinkProps {
  href: string;
  label: string;
  external?: boolean;
  meta?: string;
  metaNote?: string;
  isTextOnlyCv?: boolean;
  hasVerifiedSource?: boolean;
  onNavigate?: (href: string) => void;
  className?: string;
  onDark?: boolean;
}

/**
 * Functional evidence endpoint link:
 * Consistent enterprise link styling with precision verification node.
 */
export const CheckingEndpointLink: React.FC<CheckingEndpointLinkProps> = ({
  href,
  label,
  external = false,
  meta,
  metaNote,
  isTextOnlyCv = false,
  hasVerifiedSource = true,
  onNavigate,
  className = ''
}) => {
  if (!href || !label || !hasVerifiedSource) return null;
  const displayMeta = meta || metaNote;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!external && onNavigate && href.startsWith('/')) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  return (
    <a
      href={href}
      onClick={handleClick}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className={`group inline-flex items-center gap-2 text-sm font-semibold text-[#0F172A] hover:text-[#1D4ED8] transition-colors py-1 ${className}`}
    >
      {!isTextOnlyCv && (
        <svg
          width="16"
          height="12"
          viewBox="0 0 16 12"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M1 1.5V10.5"
            stroke="#0F172A"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <path
            d="M1 6H10.5"
            stroke="#1D4ED8"
            strokeWidth="1.5"
            strokeLinecap="square"
          />
          <rect
            x="10.5"
            y="3.75"
            width="4.5"
            height="4.5"
            fill="#1D4ED8"
            className="group-hover:fill-[#0F172A] transition-colors"
          />
        </svg>
      )}
      <span className="underline decoration-[#CBD5E1] decoration-1 underline-offset-4 group-hover:decoration-[#1D4ED8]">
        {label}
      </span>
      {external && (
        <span
          className="text-xs font-normal no-underline text-[#64748B]"
          aria-label="(opens external site)"
        >
          ↗
        </span>
      )}
      {displayMeta && (
        <span className="text-xs font-normal no-underline text-[#64748B]">
          · {displayMeta}
        </span>
      )}
    </a>
  );
};

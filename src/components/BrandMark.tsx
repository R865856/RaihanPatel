import React from 'react';
import { shouldRenderEndpointMark } from '../utils/portfolio';

interface BrandMarkProps {
  size?: 16 | 24;
  onDark?: boolean;
  className?: string;
}

/**
 * Original inline SVG mark ("The Checking Margin"):
 * Two parallel vertical strokes suggest a book spine;
 * one short horizontal stroke steps out from the right spine and ends at a square point.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 24,
  onDark = false,
  className = ''
}) => {
  const spineColor = onDark ? '#F7F3E8' : '#192D32';
  const copperColor = onDark ? '#D88B68' : '#934825';

  if (size === 16) {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 16 16"
        width="16"
        height="16"
        fill="none"
        aria-hidden="true"
        className={`shrink-0 ${className}`}
      >
        <path
          d="M3.5 2.5V13.5M7 2.5V13.5"
          stroke={spineColor}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <path
          d="M7 8H11.5"
          stroke={copperColor}
          strokeWidth="1.75"
          strokeLinecap="square"
        />
        <rect x="11" y="6.5" width="3" height="3" fill={copperColor} />
      </svg>
    );
  }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <path
        d="M5 3.5V20.5M10 3.5V20.5"
        stroke={spineColor}
        strokeWidth="2"
        strokeLinecap="square"
      />
      <path
        d="M10 12H16.5"
        stroke={copperColor}
        strokeWidth="2"
        strokeLinecap="square"
      />
      <rect x="16.5" y="10" width="4" height="4" fill={copperColor} />
    </svg>
  );
};

interface EndpointGraphicProps {
  onDark?: boolean;
}

/**
 * The checking-margin endpoint graphic: a short horizontal stroke stepping out to a square point.
 * Used only beside a real page reference, test result, or verified evidence link.
 */
export const EndpointGraphic: React.FC<EndpointGraphicProps> = ({ onDark = false }) => {
  const copperColor = onDark ? '#D88B68' : '#934825';
  const spineColor = onDark ? 'rgba(247,243,232,0.5)' : 'rgba(25,45,50,0.45)';
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 18 16"
      width="18"
      height="16"
      fill="none"
      aria-hidden="true"
      className="shrink-0 mt-0.5"
    >
      <path d="M2 2V14M5.5 2V14" stroke={spineColor} strokeWidth="1.5" strokeLinecap="square" />
      <path d="M5.5 8H12.5" stroke={copperColor} strokeWidth="1.75" strokeLinecap="square" />
      <rect x="12.5" y="6" width="3.5" height="3.5" fill={copperColor} />
    </svg>
  );
};

interface CheckingEndpointLinkProps {
  label: string;
  href?: string;
  external?: boolean;
  hasVerifiedSource?: boolean;
  isTextOnlyCv?: boolean;
  onDark?: boolean;
  metaNote?: string;
  onNavigate?: (href: string) => void;
}

export const CheckingEndpointLink: React.FC<CheckingEndpointLinkProps> = ({
  label,
  href,
  external = false,
  hasVerifiedSource = true,
  isTextOnlyCv = false,
  onDark = false,
  metaNote,
  onNavigate
}) => {
  const showMark = shouldRenderEndpointMark({
    hasVerifiedSource: Boolean(hasVerifiedSource && href),
    label,
    isTextOnlyCv
  });

  const handleInternalClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!external && href && onNavigate && href.startsWith('/')) {
      e.preventDefault();
      onNavigate(href);
    }
  };

  if (!href) {
    return (
      <div className="text-sm">
        <span className={onDark ? 'text-[#E5DFCE]' : 'text-[#3A4F54]'}>{label}</span>
        {metaNote && (
          <p className={`text-xs mt-1 ${onDark ? 'text-[#C8C2B0]' : 'text-[#3A4F54]'}`}>
            {metaNote}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2.5">
      {showMark && <EndpointGraphic onDark={onDark} />}
      <div className="min-w-0">
        <a
          href={href}
          onClick={handleInternalClick}
          target={external ? '_blank' : undefined}
          rel={external ? 'noopener noreferrer' : undefined}
          className={`inline-flex items-center gap-1.5 font-semibold text-base leading-snug min-h-[36px] ${
            onDark ? 'editorial-link-on-ink' : 'editorial-link'
          }`}
        >
          <span>{label}</span>
          {external && (
            <span className="text-xs font-normal opacity-80" aria-label="(opens external site)">
              ↗
            </span>
          )}
        </a>
        {metaNote && (
          <p className={`text-xs mt-0.5 leading-relaxed ${onDark ? 'text-[#D6D0BE]' : 'text-[#3A4F54]'}`}>
            {metaNote}
          </p>
        )}
      </div>
    </div>
  );
};

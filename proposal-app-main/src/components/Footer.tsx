import type { MouseEvent } from 'react';

interface FooterProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Footer({ currentPath, onNavigate }: FooterProps) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#F6D6DF] bg-[#FFF5F7]/80 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm text-[#7A5161]">
        <div className="flex items-center gap-1.5 text-[#5C3344] font-medium">
          <span>HeartNote</span>
          <span aria-hidden="true" className="text-[#E13B67]">♥</span>
          <span className="text-[#9E6B7E]">· Made for thoughtful moments</span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-5 sm:gap-6"
        >
          <a
            href="/privacy"
            onClick={(e) => handleLinkClick(e, '/privacy')}
            className={`min-h-[44px] inline-flex items-center transition-colors ${
              currentPath === '/privacy' || currentPath === '/privacy-policy'
                ? 'text-[#3B1D2A] font-semibold underline decoration-[#E13B67] decoration-2 underline-offset-4'
                : 'hover:text-[#3B1D2A]'
            }`}
          >
            Privacy Policy
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLinkClick(e, '/contact')}
            className={`min-h-[44px] inline-flex items-center transition-colors ${
              currentPath === '/contact' || currentPath === '/contact-us'
                ? 'text-[#3B1D2A] font-semibold underline decoration-[#E13B67] decoration-2 underline-offset-4'
                : 'hover:text-[#3B1D2A]'
            }`}
          >
            Contact Us
          </a>
        </nav>
      </div>
    </footer>
  );
}

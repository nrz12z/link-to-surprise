import type { MouseEvent } from 'react';

interface FooterProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const FOOTER_LINKS = [
  { label: 'Home', path: '/', match: (p: string) => p === '/' },
  { label: 'Guides', path: '/guides', match: (p: string) => p.startsWith('/guides') },
  { label: 'FAQ', path: '/faq', match: (p: string) => p === '/faq' || p === '/faq/' },
  { label: 'About Us', path: '/about', match: (p: string) => p === '/about' || p === '/about-us' },
  { label: 'Contact Us', path: '/contact', match: (p: string) => p === '/contact' || p === '/contact-us' },
  {
    label: 'Privacy Policy',
    path: '/privacy',
    match: (p: string) => p === '/privacy' || p === '/privacy-policy',
  },
  {
    label: 'Terms & Conditions',
    path: '/terms',
    match: (p: string) => p === '/terms' || p === '/terms-and-conditions',
  },
];

export function Footer({ currentPath, onNavigate }: FooterProps) {
  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="border-t border-[#F6D6DF] bg-[#FFF5F7]/80 mt-auto">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#7A5161]">
        <div className="flex items-center gap-1.5 text-[#5C3344] font-medium">
          <span>HeartNote</span>
          <span aria-hidden="true" className="text-[#E13B67]">
            ♥
          </span>
          <span className="text-[#9E6B7E]">· Made for thoughtful moments</span>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1"
        >
          {FOOTER_LINKS.map((item) => {
            const active = item.match(currentPath);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleLinkClick(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[44px] inline-flex items-center transition-colors ${
                  active
                    ? 'text-[#3B1D2A] font-semibold underline decoration-[#E13B67] decoration-2 underline-offset-4'
                    : 'hover:text-[#3B1D2A]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      </div>
    </footer>
  );
}

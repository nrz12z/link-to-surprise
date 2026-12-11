import type { MouseEvent } from 'react';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_ITEMS = [
  { label: 'Create', path: '/', match: (p: string) => p === '/' },
  { label: 'Guides', path: '/guides', match: (p: string) => p.startsWith('/guides') },
  {
    label: 'My Proposals',
    path: '/dashboard',
    match: (p: string) => p.startsWith('/dashboard') || p.startsWith('/creator'),
  },
  {
    label: 'About',
    path: '/about',
    match: (p: string) => p === '/about' || p === '/about-us',
  },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-30 bg-[#FFF5F7]/90 backdrop-blur-md border-b border-[#F6D6DF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#3B1D2A] whitespace-nowrap shrink-0 flex items-center gap-1.5 min-h-[44px]"
        >
          <span>HeartNote</span>
          <span aria-hidden="true" className="text-[#E13B67]">
            ♥
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-6 text-sm font-medium text-[#7A5161]">
          {NAV_ITEMS.map((item) => {
            const active = item.match(currentPath);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`whitespace-nowrap shrink-0 min-h-[44px] px-1 inline-flex items-center transition-colors ${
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

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-menu"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="sm:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl text-[#3B1D2A] hover:bg-[#FFE9EF] transition-colors cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile navigation"
          className="sm:hidden border-t border-[#F6D6DF] bg-[#FFF5F7] px-4 py-3 flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const active = item.match(currentPath);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNavClick(e, item.path)}
                aria-current={active ? 'page' : undefined}
                className={`min-h-[44px] px-3 rounded-xl inline-flex items-center text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#FFE6EE] text-[#3B1D2A] font-semibold'
                    : 'text-[#7A5161] hover:bg-[#FFF0F4] hover:text-[#3B1D2A]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}

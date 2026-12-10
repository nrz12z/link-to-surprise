interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-[#FFF5F7]/90 backdrop-blur-md border-b border-[#F6D6DF]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#3B1D2A] whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 min-h-[44px]"
        >
          <span>HeartNote</span>
          <span aria-hidden="true" className="text-[#E13B67]">♥</span>
        </button>

        <nav className="flex items-center gap-4 sm:gap-6 text-sm font-medium text-[#7A5161]">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className={`whitespace-nowrap shrink-0 min-h-[44px] px-1 transition-colors cursor-pointer ${
              currentPath === '/'
                ? 'text-[#3B1D2A] underline decoration-[#E13B67] decoration-2 underline-offset-4'
                : 'hover:text-[#3B1D2A]'
            }`}
          >
            Create
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/dashboard')}
            className={`whitespace-nowrap shrink-0 min-h-[44px] px-1 transition-colors cursor-pointer ${
              currentPath.startsWith('/dashboard') || currentPath.startsWith('/creator')
                ? 'text-[#3B1D2A] underline decoration-[#E13B67] decoration-2 underline-offset-4'
                : 'hover:text-[#3B1D2A]'
            }`}
          >
            My Proposals
          </button>
        </nav>
      </div>
    </header>
  );
}

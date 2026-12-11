import type { MouseEvent } from 'react';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { usePageMeta } from '../utils/seo';

interface NotFoundPageProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export function NotFoundPage({ currentPath, onNavigate }: NotFoundPageProps) {
  usePageMeta({
    title: 'Page Not Found — HeartNote',
    description: 'The requested page could not be found on HeartNote.',
    path: currentPath || '/',
    noindex: true,
  });

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main className="max-w-xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
      <section className="bg-white rounded-3xl p-8 sm:p-10 border border-[#F6D6DF] shadow-[0_12px_36px_-12px_rgba(190,45,86,0.12)] text-center space-y-5">
        <div className="text-4xl" aria-hidden="true">
          💌
        </div>
        <div className="space-y-2">
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#3B1D2A]">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#7A5161] leading-relaxed">
            We couldn&apos;t find a page at{' '}
            <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">
              {currentPath}
            </code>
            . It may have been moved or typed differently.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#E13B67] text-white text-sm font-semibold hover:bg-[#C92A54] transition-colors inline-flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </a>

          <a
            href="/guides"
            onClick={(e) => handleNavClick(e, '/guides')}
            className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#FFF0F4] border border-[#F2C6D3] text-[#3B1D2A] text-sm font-semibold hover:bg-[#FFE3EB] transition-colors inline-flex items-center justify-center gap-2"
          >
            <BookOpen className="w-4 h-4 text-[#E13B67]" />
            <span>Browse Guides</span>
          </a>
        </div>
      </section>
    </main>
  );
}

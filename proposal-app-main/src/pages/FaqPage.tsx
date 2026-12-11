import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, HelpCircle } from 'lucide-react';
import { HEARTNOTE_FAQS } from '../data/faqs';
import { buildFaqJsonLd, usePageMeta } from '../utils/seo';

interface FaqPageProps {
  onNavigate: (path: string) => void;
}

export function FaqPage({ onNavigate }: FaqPageProps) {
  usePageMeta({
    title: 'Frequently Asked Questions — HeartNote',
    description:
      'Answers to common questions about creating HeartNote proposal cards, preview mode, YouTube song links, sealed reply letters, link retention, and privacy.',
    path: '/faq',
    jsonLd: buildFaqJsonLd(HEARTNOTE_FAQS),
  });

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-8">
      <div>
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6272] hover:text-[#3B1D2A] transition-colors py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </a>
      </div>

      <article className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F6D6DF] shadow-[0_12px_36px_-12px_rgba(190,45,86,0.12)] space-y-8">
        <header className="space-y-2 pb-6 border-b border-[#F8DFE6]">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E13B67]">
            <HelpCircle className="w-4 h-4" />
            <span>Help &amp; FAQ</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#3B1D2A]">
            Frequently Asked Questions
          </h1>
          <p className="text-sm sm:text-base text-[#7A5161] leading-relaxed">
            Clear answers about how HeartNote cards, generated links, sealed replies, and data
            privacy work.
          </p>
        </header>

        <div className="space-y-6">
          {HEARTNOTE_FAQS.map((item) => (
            <section key={item.question} className="space-y-1.5 pb-5 border-b border-[#F8DFE6] last:border-b-0 last:pb-0">
              <h2 className="font-display text-lg sm:text-xl font-semibold text-[#3B1D2A]">
                {item.question}
              </h2>
              <p className="text-sm sm:text-base text-[#5C3344] leading-relaxed">
                {item.answer}
              </p>
            </section>
          ))}
        </div>

        <footer className="pt-4 border-t border-[#F8DFE6] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-[#7A5161]">
            Still have a question?{' '}
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, '/contact')}
              className="font-semibold text-[#E13B67] underline underline-offset-2"
            >
              Contact us
            </a>{' '}
            or browse our{' '}
            <a
              href="/guides"
              onClick={(e) => handleNavClick(e, '/guides')}
              className="font-semibold text-[#E13B67] underline underline-offset-2"
            >
              proposal guides
            </a>
            .
          </p>

          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-[#E13B67] text-white text-sm font-semibold hover:bg-[#C92A54] transition-colors inline-flex items-center justify-center gap-2 shrink-0"
          >
            <span>Create a Card</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </footer>
      </article>
    </main>
  );
}

import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Clock } from 'lucide-react';
import { GUIDE_ARTICLES } from '../data/articles';
import { usePageMeta } from '../utils/seo';

interface GuidesPageProps {
  onNavigate: (path: string) => void;
}

export function GuidesPage({ onNavigate }: GuidesPageProps) {
  usePageMeta({
    title: 'Proposal & Surprise Ideas Library — HeartNote Guides',
    description:
      'Explore practical guides on creative ways to propose, writing personal proposal messages, long-distance relationship surprises, and anniversary ideas.',
    path: '/guides',
  });

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <div className="space-y-4">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6272] hover:text-[#3B1D2A] transition-colors py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Proposal Creator</span>
        </a>

        <header className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E13B67]">
            <BookOpen className="w-4 h-4" />
            <span>HeartNote Guides</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#3B1D2A] tracking-tight">
            Thoughtful Proposal, Letter &amp; Surprise Guides
          </h1>
          <p className="text-sm sm:text-base text-[#7A5161] leading-relaxed">
            Practical ideas, real message examples, and step-by-step planning tips to help you
            craft a personal proposal, long-distance reveal, or birthday and anniversary surprise.
          </p>
        </header>
      </div>

      <section aria-label="All guides" className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {GUIDE_ARTICLES.map((article) => {
          const articlePath = `/guides/${article.slug}`;
          return (
            <article
              key={article.slug}
              className="bg-white rounded-3xl p-6 sm:p-7 border border-[#F6D6DF] shadow-[0_10px_30px_-14px_rgba(190,45,86,0.12)] flex flex-col justify-between gap-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-[#8E6272]">
                  <span className="font-semibold text-[#E13B67]">{article.category}</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{article.readingTime}</span>
                  </span>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#3B1D2A] leading-snug">
                  <a
                    href={articlePath}
                    onClick={(e) => handleNavClick(e, articlePath)}
                    className="hover:text-[#E13B67] transition-colors"
                  >
                    {article.title}
                  </a>
                </h2>

                <p className="text-sm text-[#5C3344] leading-relaxed">{article.summary}</p>
              </div>

              <div className="pt-3 border-t border-[#F8DFE6]">
                <a
                  href={articlePath}
                  onClick={(e) => handleNavClick(e, articlePath)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E13B67] hover:text-[#B02249] transition-colors py-1"
                >
                  <span>Read full guide</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </article>
          );
        })}
      </section>

      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F6D6DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            Ready to put these ideas into practice?
          </h2>
          <p className="text-sm text-[#7A5161]">
            Customize a greeting, question, song link, and private letter in under two minutes—or
            check our{' '}
            <a
              href="/faq"
              onClick={(e) => handleNavClick(e, '/faq')}
              className="font-semibold text-[#E13B67] underline underline-offset-2"
            >
              FAQ
            </a>{' '}
            if you have questions first.
          </p>
        </div>
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#E13B67] text-white text-sm font-semibold hover:bg-[#C92A54] transition-colors inline-flex items-center justify-center gap-2 shrink-0"
        >
          <span>Create a HeartNote Card</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </section>
    </main>
  );
}

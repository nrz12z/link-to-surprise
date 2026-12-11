import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Calendar, Clock } from 'lucide-react';
import { AdBanner } from '../components/AdBanner';
import { GUIDE_ARTICLES, GuideArticle } from '../data/articles';
import { buildArticleJsonLd, usePageMeta } from '../utils/seo';

interface ArticlePageProps {
  article: GuideArticle;
  onNavigate: (path: string) => void;
}

export function ArticlePage({ article, onNavigate }: ArticlePageProps) {
  const articlePath = `/guides/${article.slug}`;

  usePageMeta({
    title: `${article.title} — HeartNote Guides`,
    description: article.metaDescription,
    path: articlePath,
    type: 'article',
    jsonLd: buildArticleJsonLd(article),
  });

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  const currentIndex = GUIDE_ARTICLES.findIndex((item) => item.slug === article.slug);
  const relatedArticles = GUIDE_ARTICLES.filter((item) => item.slug !== article.slug)
    .slice(currentIndex % Math.max(1, GUIDE_ARTICLES.length - 3), (currentIndex % Math.max(1, GUIDE_ARTICLES.length - 3)) + 3);

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-10">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#8E6272]">
        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="hover:text-[#3B1D2A] font-medium transition-colors"
        >
          Home
        </a>
        <span aria-hidden="true">/</span>
        <a
          href="/guides"
          onClick={(e) => handleNavClick(e, '/guides')}
          className="hover:text-[#3B1D2A] font-medium transition-colors"
        >
          Guides
        </a>
        <span aria-hidden="true">/</span>
        <span className="text-[#3B1D2A] font-semibold truncate max-w-[260px] sm:max-w-md">
          {article.title}
        </span>
      </nav>

      <article className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F6D6DF] shadow-[0_12px_36px_-12px_rgba(190,45,86,0.12)] space-y-8">
        <header className="space-y-4 pb-6 border-b border-[#F8DFE6]">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#8E6272]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#E13B67]">
              <BookOpen className="w-3.5 h-3.5" />
              <span>{article.category}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              <span>{article.readingTime}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              <span>{article.publishedDate}</span>
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#3B1D2A] leading-tight">
            {article.title}
          </h1>

          <p className="text-sm sm:text-base text-[#7A5161] leading-relaxed">{article.summary}</p>
        </header>

        <section className="space-y-4 text-sm sm:text-base text-[#5C3344] leading-relaxed">
          {article.intro.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </section>

        <div className="space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3.5">
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#3B1D2A]">
                {section.heading}
              </h2>

              <div className="space-y-3 text-sm sm:text-base text-[#5C3344] leading-relaxed">
                {section.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#5C3344] leading-relaxed">
                  {section.bullets.map((bullet, idx) => (
                    <li key={idx}>{bullet}</li>
                  ))}
                </ul>
              )}

              {section.exampleBox && (
                <div className="rounded-2xl bg-[#FFF9FA] border border-[#F2C6D3] p-4 sm:p-5 space-y-1.5">
                  <div className="text-xs font-semibold uppercase tracking-wider text-[#E13B67]">
                    {section.exampleBox.label}
                  </div>
                  <p className="text-sm text-[#3B1D2A] leading-relaxed">
                    {section.exampleBox.text}
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        <section className="pt-6 border-t border-[#F8DFE6] space-y-2">
          <h2 className="font-display text-lg sm:text-xl font-semibold text-[#3B1D2A]">
            Key Takeaway
          </h2>
          <p className="text-sm sm:text-base text-[#5C3344] leading-relaxed">{article.takeaway}</p>
        </section>
      </article>

      {/* Manual AdSense slot rendered exclusively on substantial informational article pages when approved & configured */}
      <AdBanner pathname={articlePath} />

      <section aria-label="Continue reading" className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#3B1D2A]">
            More Guides You Might Enjoy
          </h2>
          <a
            href="/guides"
            onClick={(e) => handleNavClick(e, '/guides')}
            className="text-xs sm:text-sm font-semibold text-[#E13B67] hover:text-[#B02249] transition-colors shrink-0"
          >
            View all guides
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {relatedArticles.map((related) => {
            const relatedPath = `/guides/${related.slug}`;
            return (
              <article
                key={related.slug}
                className="bg-white rounded-2xl p-5 border border-[#F6D6DF] flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="text-[11px] font-semibold text-[#E13B67]">
                    {related.category}
                  </div>
                  <h3 className="font-display text-base font-semibold text-[#3B1D2A] leading-snug">
                    <a
                      href={relatedPath}
                      onClick={(e) => handleNavClick(e, relatedPath)}
                      className="hover:text-[#E13B67] transition-colors"
                    >
                      {related.title}
                    </a>
                  </h3>
                </div>
                <a
                  href={relatedPath}
                  onClick={(e) => handleNavClick(e, relatedPath)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#7A5161] hover:text-[#3B1D2A]"
                >
                  <span>Read guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </article>
            );
          })}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <a
          href="/guides"
          onClick={(e) => handleNavClick(e, '/guides')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#7A5161] hover:text-[#3B1D2A] transition-colors py-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Guides</span>
        </a>

        <a
          href="/"
          onClick={(e) => handleNavClick(e, '/')}
          className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-[#E13B67] text-white text-sm font-semibold hover:bg-[#C92A54] transition-colors inline-flex items-center gap-2"
        >
          <span>Create a Proposal Card</span>
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </main>
  );
}

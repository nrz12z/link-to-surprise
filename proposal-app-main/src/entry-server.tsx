import type { ReactNode } from 'react';
import { renderToString } from 'react-dom/server';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { GUIDE_ARTICLES, getArticleBySlug } from './data/articles';
import { HEARTNOTE_FAQS } from './data/faqs';
import { AboutPage } from './pages/AboutPage';
import { ArticlePage } from './pages/ArticlePage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { GuidesPage } from './pages/GuidesPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import {
  buildArticleJsonLd,
  buildCanonicalUrl,
  buildFaqJsonLd,
  buildWebSiteJsonLd,
} from './utils/seo';

export interface PrerenderMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  robots: string;
  ogType: 'website' | 'article';
  jsonLd: Record<string, unknown> | null;
}

export interface PrerenderResult {
  html: string;
  meta: PrerenderMeta;
}

const noopNavigate = () => {};

function PrerenderShell({
  currentPath,
  children,
}: {
  currentPath: string;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FFF5F7] flex flex-col">
      <Navbar currentPath={currentPath} onNavigate={noopNavigate} />
      <div className="flex-1">{children}</div>
      <Footer currentPath={currentPath} onNavigate={noopNavigate} />
    </div>
  );
}

export function getPrerenderRoutes(): string[] {
  return [
    '/',
    '/guides',
    ...GUIDE_ARTICLES.map((article) => `/guides/${article.slug}`),
    '/faq',
    '/about',
    '/contact',
    '/privacy',
    '/terms',
  ];
}

export function renderRoute(pathname: string): PrerenderResult {
  if (pathname === '/') {
    return {
      html: renderToString(
        <PrerenderShell currentPath="/">
          <HomePage onNavigate={noopNavigate} />
        </PrerenderShell>
      ),
      meta: {
        title: 'HeartNote — Create Personalized Interactive Proposal Cards & Letters',
        description:
          'Create a personalized interactive proposal or surprise card with playful YES/NO buttons, a hidden YouTube song, private love letters, and a keepsake receipt—no account needed.',
        canonicalUrl: buildCanonicalUrl('/'),
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: buildWebSiteJsonLd(),
      },
    };
  }

  if (pathname === '/guides') {
    return {
      html: renderToString(
        <PrerenderShell currentPath="/guides">
          <GuidesPage onNavigate={noopNavigate} />
        </PrerenderShell>
      ),
      meta: {
        title: 'Proposal & Surprise Ideas Library — HeartNote Guides',
        description:
          'Explore practical guides on creative ways to propose, writing personal proposal messages, long-distance relationship surprises, and anniversary ideas.',
        canonicalUrl: buildCanonicalUrl('/guides'),
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: null,
      },
    };
  }

  const articleMatch = pathname.match(/^\/guides\/([a-z0-9-]+)$/);
  if (articleMatch) {
    const article = getArticleBySlug(articleMatch[1]);
    if (!article) {
      throw new Error(`Unknown article slug for prerendering: ${articleMatch[1]}`);
    }
    return {
      html: renderToString(
        <PrerenderShell currentPath={pathname}>
          <ArticlePage article={article} onNavigate={noopNavigate} />
        </PrerenderShell>
      ),
      meta: {
        title: `${article.title} — HeartNote Guides`,
        description: article.metaDescription,
        canonicalUrl: buildCanonicalUrl(pathname),
        robots: 'index, follow',
        ogType: 'article',
        jsonLd: buildArticleJsonLd(article),
      },
    };
  }

  if (pathname === '/faq') {
    return {
      html: renderToString(
        <PrerenderShell currentPath="/faq">
          <FaqPage onNavigate={noopNavigate} />
        </PrerenderShell>
      ),
      meta: {
        title: 'Frequently Asked Questions — HeartNote',
        description:
          'Answers to common questions about creating HeartNote proposal cards, preview mode, YouTube song links, sealed reply letters, link retention, and privacy.',
        canonicalUrl: buildCanonicalUrl('/faq'),
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: buildFaqJsonLd(HEARTNOTE_FAQS),
      },
    };
  }

  if (pathname === '/about') {
    return {
      html: renderToString(
        <PrerenderShell currentPath="/about">
          <AboutPage onNavigate={noopNavigate} />
        </PrerenderShell>
      ),
      meta: {
        title: 'About HeartNote — Thoughtful Interactive Proposal Cards',
        description:
          'Learn what HeartNote is, how the interactive proposal and love letter web app works without accounts, and how it handles privacy and simplicity.',
        canonicalUrl: buildCanonicalUrl('/about'),
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: null,
      },
    };
  }

  if (pathname === '/contact') {
    return {
      html: renderToString(
        <PrerenderShell currentPath="/contact">
          <ContactPage onNavigate={noopNavigate} />
        </PrerenderShell>
      ),
      meta: {
        title: 'Contact Us — HeartNote',
        description:
          'Contact HeartNote by email for feedback, bug reports, link removal requests, or privacy questions.',
        canonicalUrl: buildCanonicalUrl('/contact'),
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: null,
      },
    };
  }

  if (pathname === '/privacy') {
    return {
      html: renderToString(
        <PrerenderShell currentPath="/privacy">
          <PrivacyPolicyPage onNavigate={noopNavigate} />
        </PrerenderShell>
      ),
      meta: {
        title: 'Privacy Policy — HeartNote',
        description:
          'Learn what data HeartNote stores in Cloud Firestore and browser localStorage, how link deletion works, and how Google AdSense and third-party embeds are handled.',
        canonicalUrl: buildCanonicalUrl('/privacy'),
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: null,
      },
    };
  }

  if (pathname === '/terms') {
    return {
      html: renderToString(
        <PrerenderShell currentPath="/terms">
          <TermsPage onNavigate={noopNavigate} />
        </PrerenderShell>
      ),
      meta: {
        title: 'Terms and Conditions — HeartNote',
        description:
          'Read the Terms and Conditions for using HeartNote, including acceptable use, user-submitted proposal content, link availability, and third-party services.',
        canonicalUrl: buildCanonicalUrl('/terms'),
        robots: 'index, follow',
        ogType: 'website',
        jsonLd: null,
      },
    };
  }

  throw new Error(`Unsupported prerender route: ${pathname}`);
}

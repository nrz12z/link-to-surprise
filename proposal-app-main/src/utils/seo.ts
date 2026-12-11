import { useEffect } from 'react';
import type { GuideArticle } from '../data/articles';
import type { FaqItem } from '../data/faqs';

export const SITE_URL = 'https://link-to-surprise.vercel.app';
export const SITE_NAME = 'HeartNote';

export interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | null;
}

export function normalizeCanonicalPath(path: string): string {
  if (!path || path === '/') return '/';
  return path.endsWith('/') ? path.slice(0, -1) : path;
}

export function buildCanonicalUrl(path: string): string {
  const normalizedPath = normalizeCanonicalPath(path);
  return `${SITE_URL}${normalizedPath === '/' ? '/' : normalizedPath}`;
}

export function buildWebSiteJsonLd(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description:
      'Create personalized interactive proposal and surprise cards with custom wording, hidden YouTube song reveals, private letters, and relationship guides.',
  };
}

export function buildArticleJsonLd(article: GuideArticle): Record<string, unknown> {
  const url = buildCanonicalUrl(`/guides/${article.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.isoDate,
    dateModified: article.isoDate,
    articleSection: article.category,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    author: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };
}

export function buildFaqJsonLd(faqs: FaqItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

function upsertMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertJsonLd(jsonLd?: Record<string, unknown> | null) {
  const existing = document.head.querySelector<HTMLScriptElement>(
    'script[data-heartnote-jsonld="true"]'
  );
  if (!jsonLd) {
    existing?.remove();
    return;
  }
  const script = existing ?? document.createElement('script');
  script.type = 'application/ld+json';
  script.dataset.heartnoteJsonld = 'true';
  script.textContent = JSON.stringify(jsonLd);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function applyPageMetadata({
  title,
  description,
  path,
  type = 'website',
  noindex = false,
  jsonLd = null,
}: PageMetaOptions) {
  if (typeof document === 'undefined') return;

  const canonicalUrl = buildCanonicalUrl(path);
  const robotsContent = noindex ? 'noindex, nofollow' : 'index, follow';

  document.title = title;
  upsertCanonical(canonicalUrl);

  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', robotsContent);

  upsertMeta('property', 'og:site_name', SITE_NAME);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:type', type);
  upsertMeta('property', 'og:url', canonicalUrl);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);

  upsertJsonLd(jsonLd);
}

export function usePageMeta(options: PageMetaOptions) {
  const { title, description, path, type = 'website', noindex = false, jsonLd = null } = options;
  const jsonLdKey = jsonLd ? JSON.stringify(jsonLd) : '';

  useEffect(() => {
    applyPageMetadata({ title, description, path, type, noindex, jsonLd });
  }, [title, description, path, type, noindex, jsonLdKey]);
}

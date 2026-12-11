/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from 'react';
import { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { getArticleBySlug } from './data/articles';

const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const ArticlePage = lazy(() =>
  import('./pages/ArticlePage').then((m) => ({ default: m.ArticlePage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const CreatorDashboardPage = lazy(() =>
  import('./pages/CreatorDashboardPage').then((m) => ({
    default: m.CreatorDashboardPage,
  }))
);
const CreatorProposalPage = lazy(() =>
  import('./pages/CreatorProposalPage').then((m) => ({
    default: m.CreatorProposalPage,
  }))
);
const FaqPage = lazy(() =>
  import('./pages/FaqPage').then((m) => ({ default: m.FaqPage }))
);
const GuidesPage = lazy(() =>
  import('./pages/GuidesPage').then((m) => ({ default: m.GuidesPage }))
);
const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage').then((m) => ({
    default: m.PrivacyPolicyPage,
  }))
);
const ProposalPage = lazy(() =>
  import('./pages/ProposalPage').then((m) => ({ default: m.ProposalPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage').then((m) => ({ default: m.TermsPage }))
);

function RouteFallback({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <div
      className={
        fullScreen
          ? 'min-h-screen bg-[#FFE8EE] flex items-center justify-center p-4'
          : 'max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center'
      }
    >
      <p className="text-sm font-medium text-[#8E5267]">Loading...</p>
    </div>
  );
}

function AppShell({
  currentPath,
  onNavigate,
  children,
}: {
  currentPath: string;
  onNavigate: (path: string) => void;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[#FFF5F7] flex flex-col">
      <Navbar currentPath={currentPath} onNavigate={onNavigate} />
      <div className="flex-1">
        <Suspense fallback={<RouteFallback />}>{children}</Suspense>
      </div>
      <Footer currentPath={currentPath} onNavigate={onNavigate} />
    </div>
  );
}

function getCurrentRoute(): { pathname: string; search: string } {
  return {
    pathname: window.location.pathname || '/',
    search: window.location.search || '',
  };
}

function AppRouter() {
  const [route, setRoute] = useState(getCurrentRoute);

  const navigate = useCallback((to: string) => {
    window.history.pushState({}, '', to);
    setRoute(getCurrentRoute());
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getCurrentRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const { pathname, search } = route;
  const searchParams = new URLSearchParams(search);
  const isPreview = searchParams.get('preview') === '1';

  // Match /p/:id (Public Recipient View — zero ads, noindex)
  const proposalMatch = pathname.match(/^\/p\/([a-zA-Z0-9_-]+)\/?$/);
  if (proposalMatch) {
    return (
      <Suspense fallback={<RouteFallback fullScreen />}>
        <ProposalPage
          proposalId={proposalMatch[1]}
          isPreview={isPreview}
          onNavigate={navigate}
        />
      </Suspense>
    );
  }

  // Match /creator/:id (Private Creator Analytics & Sealed Envelope — zero ads, noindex)
  const creatorMatch = pathname.match(/^\/creator\/([a-zA-Z0-9_-]+)\/?$/);
  if (creatorMatch) {
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <CreatorProposalPage proposalId={creatorMatch[1]} onNavigate={navigate} />
      </AppShell>
    );
  }

  // Match /dashboard (Private Browser Dashboard — zero ads, noindex)
  if (pathname === '/dashboard' || pathname === '/dashboard/') {
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <CreatorDashboardPage onNavigate={navigate} />
      </AppShell>
    );
  }

  // Match /guides (Informational Guides Library Index — zero ads)
  if (pathname === '/guides' || pathname === '/guides/') {
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <GuidesPage onNavigate={navigate} />
      </AppShell>
    );
  }

  // Match /guides/:slug (Substantial Informational Article Pages)
  const articleMatch = pathname.match(/^\/guides\/([a-z0-9-]+)\/?$/);
  if (articleMatch) {
    const article = getArticleBySlug(articleMatch[1]);
    if (article) {
      return (
        <AppShell currentPath={pathname} onNavigate={navigate}>
          <ArticlePage article={article} onNavigate={navigate} />
        </AppShell>
      );
    }
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <NotFoundPage currentPath={pathname} onNavigate={navigate} />
      </AppShell>
    );
  }

  // Match /faq
  if (pathname === '/faq' || pathname === '/faq/') {
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <FaqPage onNavigate={navigate} />
      </AppShell>
    );
  }

  // Match /about or /about-us
  if (/^\/about(-us)?\/?$/.test(pathname)) {
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <AboutPage onNavigate={navigate} />
      </AppShell>
    );
  }

  // Match /privacy or /privacy-policy
  if (/^\/privacy(-policy)?\/?$/.test(pathname)) {
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <PrivacyPolicyPage onNavigate={navigate} />
      </AppShell>
    );
  }

  // Match /terms or /terms-and-conditions
  if (/^\/terms(-and-conditions)?\/?$/.test(pathname)) {
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <TermsPage onNavigate={navigate} />
      </AppShell>
    );
  }

  // Match /contact or /contact-us
  if (/^\/contact(-us)?\/?$/.test(pathname)) {
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <ContactPage onNavigate={navigate} />
      </AppShell>
    );
  }

  // Homepage Proposal Generator
  if (pathname === '/' || pathname === '') {
    return (
      <AppShell currentPath="/" onNavigate={navigate}>
        <HomePage onNavigate={navigate} />
      </AppShell>
    );
  }

  // 404 Page for unrecognized routes (zero ads, noindex)
  return (
    <AppShell currentPath={pathname} onNavigate={navigate}>
      <NotFoundPage currentPath={pathname} onNavigate={navigate} />
    </AppShell>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppRouter />
    </ErrorBoundary>
  );
}

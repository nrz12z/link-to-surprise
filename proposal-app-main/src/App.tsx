/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import type { ReactNode } from 'react';
import { useCallback, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ContactPage } from './pages/ContactPage';
import { CreatorDashboardPage } from './pages/CreatorDashboardPage';
import { CreatorProposalPage } from './pages/CreatorProposalPage';
import { HomePage } from './pages/HomePage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { ProposalPage } from './pages/ProposalPage';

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
      <div className="flex-1">{children}</div>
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

  // Match /p/:id (Public Recipient View)
  const proposalMatch = pathname.match(/^\/p\/([a-zA-Z0-9_-]+)\/?$/);
  if (proposalMatch) {
    return (
      <ProposalPage
        proposalId={proposalMatch[1]}
        isPreview={isPreview}
        onNavigate={navigate}
      />
    );
  }

  // Match /creator/:id (Private Creator Analytics & Sealed Envelope)
  const creatorMatch = pathname.match(/^\/creator\/([a-zA-Z0-9_-]+)\/?$/);
  if (creatorMatch) {
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <CreatorProposalPage proposalId={creatorMatch[1]} onNavigate={navigate} />
      </AppShell>
    );
  }

  // Match /dashboard
  if (pathname === '/dashboard' || pathname === '/dashboard/') {
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <CreatorDashboardPage onNavigate={navigate} />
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

  // Match /contact or /contact-us
  if (/^\/contact(-us)?\/?$/.test(pathname)) {
    return (
      <AppShell currentPath={pathname} onNavigate={navigate}>
        <ContactPage onNavigate={navigate} />
      </AppShell>
    );
  }

  // Default: Homepage Proposal Generator
  return (
    <AppShell currentPath="/" onNavigate={navigate}>
      <HomePage onNavigate={navigate} />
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

import type { MouseEvent } from 'react';
import { ArrowLeft, FileText } from 'lucide-react';
import { usePageMeta } from '../utils/seo';

interface TermsPageProps {
  onNavigate: (path: string) => void;
}

export function TermsPage({ onNavigate }: TermsPageProps) {
  usePageMeta({
    title: 'Terms and Conditions — HeartNote',
    description:
      'Read the Terms and Conditions for using HeartNote, including acceptable use, user-submitted proposal content, link availability, and third-party services.',
    path: '/terms',
  });

  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-6">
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
            <FileText className="w-4 h-4" />
            <span>Terms and Conditions</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#3B1D2A]">
            Terms and Conditions
          </h1>
          <p className="text-xs sm:text-sm text-[#8E6272]">
            Effective Date: December 10, 2026
          </p>
        </header>

        <section className="space-y-3 text-sm sm:text-base text-[#5C3344] leading-relaxed">
          <p>
            By accessing or using HeartNote (<code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">https://link-to-surprise.vercel.app/</code>),
            you agree to these Terms and Conditions. If you do not agree with any part of these
            terms, please discontinue use of the website.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#5C3344] leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            1. Description of Service
          </h2>
          <p>
            HeartNote is a free web application that allows users to create personalized interactive
            question cards, attach optional YouTube song links and private letters, generate
            shareable links, and read guides on relationships and thoughtful celebrations. No user
            account or paid subscription is required.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#5C3344] leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            2. User-Submitted Content &amp; Acceptable Use
          </h2>
          <p>
            You are solely responsible for the names, greetings, questions, song URLs, and letters
            you submit or share through HeartNote. By creating or replying to a proposal card, you
            agree not to use HeartNote to:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Send harassment, threats, hate speech, defamation, or unwanted spam.</li>
            <li>Impersonate another individual or share unlawful, explicit, or abusive material.</li>
            <li>Submit malicious links, automated bulk requests, or attempts to disrupt the database.</li>
          </ul>
          <p>
            Anyone who receives an abusive or unwanted link may request its removal by contacting
            us with the proposal link ID via our{' '}
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, '/contact')}
              className="font-semibold text-[#E13B67] underline underline-offset-2"
            >
              Contact Us
            </a>{' '}
            page.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#5C3344] leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            3. Link Storage, Availability &amp; Deletion
          </h2>
          <p>
            Generated proposal links are stored in Google Cloud Firestore and do not expire
            automatically after a fixed number of days. Creators may delete proposals they created
            at any time from the{' '}
            <a
              href="/dashboard"
              onClick={(e) => handleNavClick(e, '/dashboard')}
              className="font-semibold text-[#E13B67] underline underline-offset-2"
            >
              My Proposals
            </a>{' '}
            page (provided browser local storage for that device has not been cleared) or by
            emailing us for removal.
          </p>
          <p>
            Because HeartNote is provided free of charge without guaranteed archival storage, we
            cannot guarantee uninterrupted availability or permanent retention of any link. If you
            want to preserve a memory, we recommend saving your text or downloading your keepsake
            receipt image directly.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#5C3344] leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            4. Third-Party Services &amp; Links
          </h2>
          <p>
            HeartNote integrates with third-party platforms including Google Cloud Firestore (for
            card storage), YouTube (when a user attaches a song URL), WhatsApp (when a user clicks
            Share on WhatsApp), and Google AdSense (on informational guide pages when configured).
            Your use of those third-party services is subject to their respective terms and privacy
            policies. HeartNote is not responsible for the availability or content of external
            YouTube videos or third-party websites.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#5C3344] leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            5. Intellectual Property
          </h2>
          <p>
            The HeartNote interface, original illustrations, code, and editorial guide articles are
            provided for personal, non-commercial reading and use. You retain ownership of the
            personal messages and letters you write, while granting HeartNote permission to store
            and display that content solely to operate the shareable link you requested.
          </p>
        </section>

        <section className="space-y-3 text-sm text-[#5C3344] leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            6. Disclaimer &amp; Changes to These Terms
          </h2>
          <p>
            HeartNote is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis
            without warranties of any kind, whether express or implied. We may update these Terms
            and Conditions periodically to reflect functional or policy updates; continued use of
            the website after changes are posted constitutes acceptance of the updated terms.
          </p>
        </section>

        <section className="pt-4 border-t border-[#F8DFE6] text-xs sm:text-sm text-[#8E6272] flex flex-wrap items-center justify-between gap-3">
          <span>
            Questions? Email{' '}
            <a
              href="mailto:neerzthapa1@gmail.com"
              className="font-semibold text-[#E13B67] underline underline-offset-2 break-all"
            >
              neerzthapa1@gmail.com
            </a>
          </span>
          <a
            href="/privacy"
            onClick={(e) => handleNavClick(e, '/privacy')}
            className="font-semibold text-[#E13B67] underline underline-offset-2"
          >
            Read Privacy Policy
          </a>
        </section>
      </article>
    </main>
  );
}

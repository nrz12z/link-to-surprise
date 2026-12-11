import type { MouseEvent } from 'react';
import { ShieldCheck, Database, Cookie, Megaphone, Mail, ArrowLeft, Clock } from 'lucide-react';
import { usePageMeta } from '../utils/seo';

interface PrivacyPolicyPageProps {
  onNavigate: (path: string) => void;
}

export function PrivacyPolicyPage({ onNavigate }: PrivacyPolicyPageProps) {
  usePageMeta({
    title: 'Privacy Policy — HeartNote',
    description:
      'Learn what data HeartNote stores in Cloud Firestore and browser localStorage, how link deletion works, and how Google AdSense and third-party embeds are handled.',
    path: '/privacy',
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
            <ShieldCheck className="w-4 h-4" />
            <span>Privacy Policy</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#3B1D2A]">
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-[#8E6272]">
            Effective Date: December 10, 2026
          </p>
        </header>

        <section className="space-y-3 text-sm sm:text-base text-[#5C3344] leading-relaxed">
          <p>
            HeartNote respects your privacy. This Privacy Policy explains accurately what data
            this website collects, stores, and uses when you create, view, or respond to a
            proposal card or read our guides.
          </p>
          <p>
            HeartNote does <strong>not</strong> require user accounts, sign-in, passwords, phone
            numbers, or payment details.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A] flex items-center gap-2">
            <Database className="w-5 h-5 text-[#E13B67] shrink-0" />
            <span>1. Information Stored by HeartNote</span>
          </h2>
          <div className="space-y-3 text-sm text-[#5C3344] leading-relaxed">
            <p>
              When you use the HeartNote card generator, only the information needed to run the
              proposal card experience is stored in <strong>Google Cloud Firestore</strong>:
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Proposal content you submit:</strong> recipient name, optional sender name,
                greeting, proposal question, button labels, success heading and message, optional
                YouTube song URL, and optional letter for the recipient.
              </li>
              <li>
                <strong>Proposal state &amp; counters:</strong> a randomly generated proposal ID,
                a randomly generated anonymous creator browser ID, answer status (
                <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">pending</code>,{' '}
                <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">accepted</code>, or{' '}
                <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">declined</code>),
                view count, &ldquo;No&rdquo; escape-attempt count, and timestamps (creation, update,
                first opened, response, and letter timestamps).
              </li>
              <li>
                <strong>Recipient reply letters:</strong> if a recipient accepts and submits an
                optional reply note, that message and the optional sender name are stored so the
                creator can read it on the creator details page.
              </li>
              <li>
                <strong>Basic view-event metadata:</strong> when a non-preview proposal link is
                opened, HeartNote records a view event containing only a broad screen-size category (
                <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">mobile</code>,{' '}
                <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">tablet</code>, or{' '}
                <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">desktop</code>,
                based on browser window width) and an{' '}
                <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">openedAt</code> timestamp.
                HeartNote does not collect IP addresses, GPS location, or user account profiles in
                application code.
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A] flex items-center gap-2">
            <Clock className="w-5 h-5 text-[#E13B67] shrink-0" />
            <span>2. Retention, Link Expiration &amp; Deletion</span>
          </h2>
          <div className="space-y-2.5 text-sm text-[#5C3344] leading-relaxed">
            <p>
              HeartNote does <strong>not</strong> set an automatic time-based expiration on
              generated proposal links. Proposal documents remain stored in Google Cloud Firestore
              so recipients can revisit their keepsake until deleted.
            </p>
            <p>
              Creators can delete any proposal they created at any time from the{' '}
              <a
                href="/dashboard"
                onClick={(e) => handleNavClick(e, '/dashboard')}
                className="font-semibold text-[#E13B67] underline underline-offset-2"
              >
                My Proposals
              </a>{' '}
              page. If you cleared your browser storage or received a link you want removed, you
              can email us with the proposal link ID and we will delete it promptly.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A] flex items-center gap-2">
            <Cookie className="w-5 h-5 text-[#E13B67] shrink-0" />
            <span>3. Browser Storage &amp; Cookies</span>
          </h2>
          <div className="space-y-2.5 text-sm text-[#5C3344] leading-relaxed">
            <p>
              HeartNote stores a single randomly generated anonymous identifier (
              <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">
                heartnote_creator_id
              </code>
              ) in your browser&apos;s{' '}
              <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">localStorage</code>{' '}
              so your <strong>My Proposals</strong> dashboard can display links created from your
              browser without requiring a login.
            </p>
            <p>
              HeartNote application code does not set custom tracking cookies. However, third-party
              services and advertising partners described below may set or read cookies,{' '}
              <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">localStorage</code>,
              or similar browser technologies when loaded. You can clear or block cookies and site
              data at any time in your browser settings.
            </p>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A] flex items-center gap-2">
            <Megaphone className="w-5 h-5 text-[#E13B67] shrink-0" />
            <span>4. Advertising Technologies &amp; Third-Party Services</span>
          </h2>
          <div className="space-y-3 text-sm text-[#5C3344] leading-relaxed">
            <p>HeartNote interacts with the following third-party services:</p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Google Firebase / Cloud Firestore:</strong> Stores proposal cards, view
                counts, and reply notes so shareable links work across devices.
              </li>
              <li>
                <strong>Google AdSense (when approved and enabled):</strong> HeartNote restricts
                Google AdSense display units (
                <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">pagead2.googlesyndication.com</code>)
                exclusively to informational guide articles in clearly designated sections labeled
                &ldquo;Advertisement&rdquo;. Google ads are never loaded on proposal creation
                screens, generated proposal links, interactive YES/NO screens, celebration views,
                or error pages. Third-party vendors, including Google, may use cookies to serve ads
                based on a user&apos;s prior visits to this website or other websites. You may opt
                out of personalized advertising by visiting{' '}
                <a
                  href="https://adssettings.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#E13B67] underline underline-offset-2"
                >
                  Google Ads Settings
                </a>{' '}
                or{' '}
                <a
                  href="https://www.aboutads.info/choices/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#E13B67] underline underline-offset-2"
                >
                  aboutads.info
                </a>
                .
              </li>
              <li>
                <strong>YouTube Embeds:</strong> When a creator attaches a YouTube song link, the
                accepted celebration view loads a YouTube player via{' '}
                <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">youtube-nocookie.com</code>{' '}
                (YouTube&apos;s privacy-enhanced mode) or links to YouTube.
              </li>
              <li>
                <strong>Google Fonts &amp; WhatsApp Sharing:</strong> Typography is loaded from
                Google Fonts, and clicking &ldquo;Share on WhatsApp&rdquo; opens{' '}
                <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">wa.me</code>{' '}
                with your share text only when you explicitly click that button.
              </li>
            </ul>
          </div>
        </section>

        <section className="space-y-3">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A] flex items-center gap-2">
            <Mail className="w-5 h-5 text-[#E13B67] shrink-0" />
            <span>5. Contact Us About Privacy</span>
          </h2>
          <div className="space-y-2.5 text-sm text-[#5C3344] leading-relaxed">
            <p>
              If you have questions about this Privacy Policy or would like a proposal removed,
              please contact us at{' '}
              <a
                href="mailto:neerzthapa1@gmail.com"
                className="font-semibold text-[#E13B67] underline underline-offset-2 break-all"
              >
                neerzthapa1@gmail.com
              </a>{' '}
              or visit our{' '}
              <a
                href="/contact"
                onClick={(e) => handleNavClick(e, '/contact')}
                className="font-semibold text-[#E13B67] underline underline-offset-2"
              >
                Contact Us
              </a>{' '}
              page.
            </p>
          </div>
        </section>
      </article>
    </main>
  );
}

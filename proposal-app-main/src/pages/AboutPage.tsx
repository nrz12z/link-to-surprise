import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, Heart, Lock, Sparkles } from 'lucide-react';
import { usePageMeta } from '../utils/seo';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  usePageMeta({
    title: 'About HeartNote — Thoughtful Interactive Proposal Cards',
    description:
      'Learn what HeartNote is, how the interactive proposal and love letter web app works without accounts, and how it handles privacy and simplicity.',
    path: '/about',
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
            <Heart className="w-4 h-4" />
            <span>About HeartNote</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#3B1D2A]">
            Made for Simple, Thoughtful Moments
          </h1>
          <p className="text-sm sm:text-base text-[#7A5161] leading-relaxed">
            HeartNote is an independent web application designed to help people ask meaningful
            questions, share dedicated songs, and exchange private notes without unnecessary friction.
          </p>
        </header>

        <section className="space-y-3 text-sm sm:text-base text-[#5C3344] leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            Why HeartNote Exists
          </h2>
          <p>
            Most relationship moments do not need an app install, a paid subscription, or an account
            wall. HeartNote focuses on doing one thing well: letting anyone create a warm,
            personalized question card in a couple of minutes and share it as a clean private link.
          </p>
          <p>
            Whether someone is asking a partner to be their Valentine, planning an anniversary
            surprise, inviting a crush out for coffee, or celebrating a long-distance milestone over
            a video call, the goal is to keep the focus on the words and the moment itself.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            How the Application Is Built
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl bg-[#FFF9FA] border border-[#F2C6D3] p-5 space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B1D2A]">
                <Sparkles className="w-4 h-4 text-[#E13B67]" />
                <span>No Sign-Up Required</span>
              </div>
              <p className="text-sm text-[#5C3344] leading-relaxed">
                HeartNote assigns an anonymous creator ID in your browser&apos;s local storage so
                your My Proposals dashboard remembers links you created on that device without
                asking for an email address or password.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFF9FA] border border-[#F2C6D3] p-5 space-y-2">
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-[#3B1D2A]">
                <Lock className="w-4 h-4 text-[#E13B67]" />
                <span>Minimal Data &amp; Creator Control</span>
              </div>
              <p className="text-sm text-[#5C3344] leading-relaxed">
                Only the card text, optional song URL, private letter, and response status needed
                for the link to work are stored in Google Cloud Firestore. Creators can delete any
                proposal from their dashboard at any time.
              </p>
            </div>
          </div>
        </section>

        <section className="space-y-3 text-sm sm:text-base text-[#5C3344] leading-relaxed">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            Editorial Guides &amp; Transparency
          </h2>
          <p>
            Alongside the interactive card generator, HeartNote publishes original relationship,
            writing, and celebration guides to help visitors craft personal messages rather than
            relying on generic templates.
          </p>
          <p>
            To keep HeartNote free to use, informational guide articles may display clearly labeled
            advertising once configured. Advertisements are intentionally excluded from proposal
            creation screens, generated proposal links, interactive YES/NO cards, celebration
            screens, and error pages.
          </p>
        </section>

        <section className="pt-6 border-t border-[#F8DFE6] flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
            <a
              href="/guides"
              onClick={(e) => handleNavClick(e, '/guides')}
              className="font-semibold text-[#E13B67] underline underline-offset-2"
            >
              Read Our Guides
            </a>
            <a
              href="/privacy"
              onClick={(e) => handleNavClick(e, '/privacy')}
              className="font-semibold text-[#E13B67] underline underline-offset-2"
            >
              Privacy Policy
            </a>
            <a
              href="/terms"
              onClick={(e) => handleNavClick(e, '/terms')}
              className="font-semibold text-[#E13B67] underline underline-offset-2"
            >
              Terms &amp; Conditions
            </a>
            <a
              href="/contact"
              onClick={(e) => handleNavClick(e, '/contact')}
              className="font-semibold text-[#E13B67] underline underline-offset-2"
            >
              Contact Us
            </a>
          </div>

          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/')}
            className="min-h-[44px] px-5 py-2.5 rounded-2xl bg-[#E13B67] text-white text-sm font-semibold hover:bg-[#C92A54] transition-colors inline-flex items-center gap-2"
          >
            <span>Create a Card</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </section>
      </article>
    </main>
  );
}

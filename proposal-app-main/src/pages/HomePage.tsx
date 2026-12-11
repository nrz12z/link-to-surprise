import type { MouseEvent } from 'react';
import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Heart,
  Lock,
  Music,
  ReceiptText,
  Share2,
  Sparkles,
} from 'lucide-react';
import { LivePreview } from '../components/LivePreview';
import { ProposalCreator } from '../components/ProposalCreator';
import { GUIDE_ARTICLES } from '../data/articles';
import { DEFAULT_PROPOSAL_FORM, ProposalFormValues } from '../types';
import { buildWebSiteJsonLd, usePageMeta } from '../utils/seo';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [formValues, setFormValues] = useState<ProposalFormValues>(DEFAULT_PROPOSAL_FORM);

  usePageMeta({
    title: 'HeartNote — Create Personalized Interactive Proposal Cards & Letters',
    description:
      'Create a personalized interactive proposal or surprise card with playful YES/NO buttons, a hidden YouTube song, private love letters, and a keepsake receipt—no account needed.',
    path: '/',
    jsonLd: buildWebSiteJsonLd(),
  });

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    onNavigate(path);
  };

  const featuredGuides = GUIDE_ARTICLES.slice(0, 6);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Hero Header */}
      <section className="max-w-2xl mx-auto text-center mb-8 sm:mb-12 space-y-3">
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#3B1D2A] tracking-tight leading-[1.15]">
          Will You Be Mine? ❤️
        </h1>
        <p className="text-base sm:text-lg text-[#7A5161] leading-relaxed">
          Create an interactive proposal card with custom wording, a hidden song reveal, and a
          private love letter in seconds—no sign-up required.
        </p>
      </section>

      {/* Main 2-Column Generator & Live Preview */}
      <section aria-label="Proposal card generator" className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        <div className="lg:col-span-7">
          <ProposalCreator
            values={formValues}
            onChange={setFormValues}
            onNavigate={onNavigate}
          />
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <LivePreview values={formValues} />
        </div>
      </section>

      {/* How It Works */}
      <section aria-labelledby="how-it-works-heading" className="mt-14 sm:mt-20 pt-10 border-t border-[#F4D3DC] space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 id="how-it-works-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#3B1D2A]">
            How HeartNote Works
          </h2>
          <p className="text-sm sm:text-base text-[#7A5161] leading-relaxed">
            HeartNote is a free web tool for building personal, shareable question cards. Everything
            updates live as you type, and your recipient can open the link on any phone or desktop
            browser without creating an account.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-left">
          <div className="bg-white rounded-2xl p-6 border border-[#F6D6DF] space-y-2">
            <div className="text-xs font-mono font-semibold text-[#E13B67]">01</div>
            <h3 className="font-display text-lg font-semibold text-[#3B1D2A]">
              Personalize your card
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              Enter their name, customize the greeting, question, and button text, and optionally
              attach a YouTube song and a private letter that unlock only after they click YES.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-[#F6D6DF] space-y-2">
            <div className="text-xs font-mono font-semibold text-[#E13B67]">02</div>
            <h3 className="font-display text-lg font-semibold text-[#3B1D2A]">
              Share your private link
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              Generate a unique <code className="font-mono text-xs bg-[#FFF5F7] px-1.5 py-0.5 rounded">/p/</code> link,
              preview it safely without saving test responses, then copy the URL or send it directly
              over WhatsApp.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-6 border border-[#F6D6DF] space-y-2">
            <div className="text-xs font-mono font-semibold text-[#E13B67]">03</div>
            <h3 className="font-display text-lg font-semibold text-[#3B1D2A]">
              Unseal their reply &amp; keepsake
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              Check your <a href="/dashboard" onClick={(e) => handleLinkClick(e, '/dashboard')} className="font-semibold text-[#E13B67] underline underline-offset-2">My Proposals</a> page
              to see views, playful NO attempts, their answer, a sealed reply letter, and a
              downloadable Valentine receipt.
            </p>
          </div>
        </div>
      </section>

      {/* What HeartNote Does & Who It's For */}
      <section aria-labelledby="about-heartnote-heading" className="mt-14 pt-10 border-t border-[#F4D3DC] grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F6D6DF] space-y-3">
          <h2 id="about-heartnote-heading" className="font-display text-xl sm:text-2xl font-bold text-[#3B1D2A]">
            What Is HeartNote?
          </h2>
          <p className="text-sm sm:text-base text-[#5C3344] leading-relaxed">
            HeartNote turns a simple relationship question into a small, interactive moment.
            Instead of sending a plain text message, you build a dedicated web card where your
            partner sees a custom greeting, playful YES and NO buttons, and a celebratory reveal
            when they say yes.
          </p>
          <p className="text-sm sm:text-base text-[#5C3344] leading-relaxed">
            Because every field in the form is editable, you are not locked into Valentine&apos;s
            Day wording—you can adapt the prompt for asking someone out, planning a date night,
            celebrating an anniversary, or surprising someone on their birthday.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F6D6DF] space-y-3">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#3B1D2A]">
            Who Can Use HeartNote?
          </h2>
          <ul className="space-y-2.5 text-sm sm:text-base text-[#5C3344] leading-relaxed list-disc pl-5">
            <li>
              <strong>Couples &amp; partners:</strong> Create a lighthearted Valentine card,
              date-night invitation, or anniversary keepsake in under two minutes.
            </li>
            <li>
              <strong>Long-distance relationships:</strong> Share a synchronized reveal link during
              a video call so you can watch each other&apos;s reactions across time zones.
            </li>
            <li>
              <strong>Friends &amp; milestone planners:</strong> Customize the wording for birthday
              invitations, inside jokes, or thoughtful appreciation notes.
            </li>
            <li>
              <strong>Anyone wanting zero friction:</strong> No app download, password, or account
              registration is needed for either the creator or the recipient.
            </li>
          </ul>
        </div>
      </section>

      {/* Feature Highlights */}
      <section aria-labelledby="features-heading" className="mt-14 pt-10 border-t border-[#F4D3DC] space-y-6">
        <div className="max-w-2xl space-y-2">
          <h2 id="features-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#3B1D2A]">
            Built-In Features for a Complete Surprise
          </h2>
          <p className="text-sm sm:text-base text-[#7A5161] leading-relaxed">
            Every HeartNote link includes thoughtful details designed for both the person asking
            and the person opening the card.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-5 border border-[#F6D6DF] space-y-2">
            <Sparkles className="w-5 h-5 text-[#E13B67]" />
            <h3 className="font-display text-base font-semibold text-[#3B1D2A]">
              Playful YES &amp; NO Interactions
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              The NO button playfully dodges the first few tries before giving an honest choice,
              while the YES button grows gently until clicked.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#F6D6DF] space-y-2">
            <Music className="w-5 h-5 text-[#E13B67]" />
            <h3 className="font-display text-base font-semibold text-[#3B1D2A]">
              Hidden Song Reveal
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              Attach any standard YouTube link to unlock as Gift 1 after YES, embedded with
              YouTube&apos;s privacy-enhanced player.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#F6D6DF] space-y-2">
            <Heart className="w-5 h-5 text-[#E13B67]" />
            <h3 className="font-display text-base font-semibold text-[#3B1D2A]">
              Stationery Love Letter
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              Write up to 2,000 characters on ruled stationery paper that your recipient opens
              inside Gift 2 once they accept.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#F6D6DF] space-y-2">
            <Lock className="w-5 h-5 text-[#E13B67]" />
            <h3 className="font-display text-base font-semibold text-[#3B1D2A]">
              Sealed Reply Envelope
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              Your recipient can send a private note back through Gift 3, which arrives as a
              sealed envelope on your creator analytics page.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#F6D6DF] space-y-2">
            <ReceiptText className="w-5 h-5 text-[#E13B67]" />
            <h3 className="font-display text-base font-semibold text-[#3B1D2A]">
              Downloadable Keepsake Receipt
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              Accepted proposals generate a clean receipt summary of your names, question, and
              response timestamp that you can save as an image.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 border border-[#F6D6DF] space-y-2">
            <Share2 className="w-5 h-5 text-[#E13B67]" />
            <h3 className="font-display text-base font-semibold text-[#3B1D2A]">
              Preview &amp; Manage Anytime
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              Test your card in Preview Mode before sharing, track views, or delete any proposal
              you created from your browser dashboard.
            </p>
          </div>
        </div>
      </section>

      {/* Informational Guides Library */}
      <section aria-labelledby="guides-section-heading" className="mt-14 pt-10 border-t border-[#F4D3DC] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-2xl space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E13B67]">
              <BookOpen className="w-4 h-4" />
              <span>Relationship &amp; Writing Guides</span>
            </div>
            <h2 id="guides-section-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#3B1D2A]">
              Ideas &amp; Advice for Your Surprise
            </h2>
            <p className="text-sm sm:text-base text-[#7A5161] leading-relaxed">
              Not sure what to write or how to time your reveal? Browse our original guides for
              practical ideas and real message examples.
            </p>
          </div>

          <a
            href="/guides"
            onClick={(e) => handleLinkClick(e, '/guides')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E13B67] hover:text-[#B02249] transition-colors shrink-0 py-1"
          >
            <span>Browse all {GUIDE_ARTICLES.length} guides</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredGuides.map((article) => {
            const path = `/guides/${article.slug}`;
            return (
              <article
                key={article.slug}
                className="bg-white rounded-2xl p-6 border border-[#F6D6DF] flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#8E6272]">
                    <span className="font-semibold text-[#E13B67]">{article.category}</span>
                    <span>{article.readingTime}</span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#3B1D2A] leading-snug">
                    <a
                      href={path}
                      onClick={(e) => handleLinkClick(e, path)}
                      className="hover:text-[#E13B67] transition-colors"
                    >
                      {article.title}
                    </a>
                  </h3>
                  <p className="text-sm text-[#7A5161] leading-relaxed line-clamp-3">
                    {article.summary}
                  </p>
                </div>

                <a
                  href={path}
                  onClick={(e) => handleLinkClick(e, path)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B1D2A] hover:text-[#E13B67] transition-colors pt-2 border-t border-[#F8DFE6]"
                >
                  <span>Read guide</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </article>
            );
          })}
        </div>

        <div className="pt-2 text-xs sm:text-sm text-[#7A5161]">
          Have questions about links, privacy, or song embeds? Read our{' '}
          <a
            href="/faq"
            onClick={(e) => handleLinkClick(e, '/faq')}
            className="font-semibold text-[#E13B67] underline underline-offset-2"
          >
            Frequently Asked Questions
          </a>
          .
        </div>
      </section>
    </main>
  );
}

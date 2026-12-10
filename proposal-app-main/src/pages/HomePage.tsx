import { useState } from 'react';
import { ProposalCreator } from '../components/ProposalCreator';
import { LivePreview } from '../components/LivePreview';
import { AdBanner } from '../components/AdBanner';
import { DEFAULT_PROPOSAL_FORM, ProposalFormValues } from '../types';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const [formValues, setFormValues] = useState<ProposalFormValues>(DEFAULT_PROPOSAL_FORM);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      {/* Hero Header */}
      <section className="max-w-2xl mx-auto text-center mb-8 sm:mb-12 space-y-3">
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#3B1D2A] tracking-tight leading-[1.15]">
          Will You Be Mine? ❤️
        </h1>
        <p className="text-base sm:text-lg text-[#7A5161] leading-relaxed">
          Create a little surprise for someone special.
        </p>
      </section>

      {/* Main 2-Column Generator & Live Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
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

      {/* Clearly Separated Ad Banner Slot */}
      <AdBanner className="mt-12" />

      {/* How It Works */}
      <section className="mt-14 sm:mt-20 pt-10 border-t border-[#F4D3DC]">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-left">
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-[#E13B67]">01</div>
            <h3 className="font-display text-lg font-semibold text-[#3B1D2A]">
              Personalize your card
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              Add her name, customize your question, and watch your Valentine card update live.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-[#E13B67]">02</div>
            <h3 className="font-display text-lg font-semibold text-[#3B1D2A]">
              Share your private link
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              Send your unique link over WhatsApp or Instagram. No account needed for her to open it.
            </p>
          </div>
          <div className="space-y-1.5">
            <div className="text-xs font-mono font-semibold text-[#E13B67]">03</div>
            <h3 className="font-display text-lg font-semibold text-[#3B1D2A]">
              Unseal her love letter
            </h3>
            <p className="text-sm text-[#7A5161] leading-relaxed">
              Get a keepsake receipt and open her sealed reply envelope privately on your creator page.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

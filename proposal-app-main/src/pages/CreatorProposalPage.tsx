import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { SealedEnvelope } from '../components/SealedEnvelope';
import { ValentineReceipt } from '../components/ValentineReceipt';
import {
  markLetterOpened,
  subscribeToPrivateLetter,
  subscribeToProposal,
} from '../services/proposalService';
import { LoveLetterDoc, ProposalDoc } from '../types';
import {
  buildPublicProposalUrl,
  buildWhatsAppShareUrl,
  formatTimestamp,
} from '../utils/proposalUtils';
import { usePageMeta } from '../utils/seo';

interface CreatorProposalPageProps {
  proposalId: string;
  onNavigate: (path: string) => void;
}

export function CreatorProposalPage({ proposalId, onNavigate }: CreatorProposalPageProps) {
  const [proposal, setProposal] = useState<ProposalDoc | null>(null);
  const [letter, setLetter] = useState<LoveLetterDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  usePageMeta({
    title: proposal
      ? `Proposal for ${proposal.herName} — Creator Analytics | HeartNote`
      : 'Creator Analytics — HeartNote',
    description: 'Private HeartNote creator analytics and sealed reply envelope.',
    path: `/creator/${proposalId}`,
    noindex: true,
  });

  useEffect(() => {
    setLoading(true);
    const unsub = subscribeToProposal(
      proposalId,
      (data) => {
        setProposal(data);
        setLoading(false);
      },
      () => {
        setProposal(null);
        setLoading(false);
      }
    );
    return () => unsub();
  }, [proposalId]);

  useEffect(() => {
    if (!proposal || !proposal.hasLetter) {
      setLetter(null);
      return;
    }
    const unsub = subscribeToPrivateLetter(proposalId, (data) => {
      setLetter(data);
    });
    return () => unsub();
  }, [proposal, proposalId]);

  if (loading) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-3xl p-8 border border-[#F6D6DF] text-center text-sm text-[#8E6272]">
          Loading creator page...
        </div>
      </main>
    );
  }

  if (!proposal) {
    return (
      <main className="max-w-md mx-auto px-4 py-14">
        <div className="bg-white rounded-3xl p-8 border border-[#F6D6DF] text-center space-y-4">
          <h1 className="font-display text-2xl font-semibold text-[#3B1D2A]">
            Proposal Not Found
          </h1>
          <button
            type="button"
            onClick={() => onNavigate('/dashboard')}
            className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#E13B67] text-white text-sm font-semibold cursor-pointer"
          >
            Back to My Proposals
          </button>
        </div>
      </main>
    );
  }

  const publicUrl = buildPublicProposalUrl(proposal.proposalId);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const answerLabel =
    proposal.status === 'accepted'
      ? 'YES ❤️'
      : proposal.status === 'declined'
        ? 'NO (Honest reply)'
        : 'Waiting for reply';

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onNavigate('/dashboard')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6272] hover:text-[#3B1D2A] transition-colors cursor-pointer py-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All My Proposals</span>
          </button>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#3B1D2A]">
            Proposal for {proposal.herName}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E6272]">
            <span>Created {formatTimestamp(proposal.createdAt)}</span>
            <span aria-hidden="true">·</span>
            <span>{answerLabel}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-white border border-[#F2C6D3] text-[#3B1D2A] text-xs sm:text-sm font-semibold hover:bg-[#FFF0F4] transition-colors flex items-center gap-2 cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-[#16A34A]" /> : <Copy className="w-4 h-4 text-[#E13B67]" />}
            <span>{copied ? 'Copied!' : 'Copy Link'}</span>
          </button>

          <a
            href={buildWhatsAppShareUrl(proposal.herName, publicUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#16A34A] text-white text-xs sm:text-sm font-semibold hover:bg-[#15803D] transition-colors flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onNavigate(`/p/${proposal.proposalId}?preview=1`)}
            className="min-h-[44px] px-4 py-2 rounded-xl bg-[#3B1D2A] text-white text-xs sm:text-sm font-semibold hover:bg-[#52293B] transition-colors flex items-center gap-2 cursor-pointer"
          >
            <ExternalLink className="w-4 h-4" />
            <span>Preview</span>
          </button>
        </div>
      </div>

      {/* Sealed Envelope / Love Letter Section */}
      {proposal.hasLetter ? (
        <SealedEnvelope
          herName={proposal.herName}
          letter={letter}
          initiallyOpened={proposal.letterOpened}
          onOpenEnvelope={() => markLetterOpened(proposal.proposalId)}
        />
      ) : (
        <div className="w-full bg-white rounded-3xl p-6 sm:p-7 border border-[#F6D6DF] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-[#FFF0F4] text-[#E13B67] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold text-[#3B1D2A]">
                {proposal.status === 'accepted'
                  ? 'Waiting for her love letter'
                  : 'Private Envelope'}
              </h2>
              <p className="text-sm text-[#7A5161]">
                {proposal.status === 'accepted'
                  ? `She said YES! If ${proposal.herName} writes you a note, a sealed envelope will appear right here.`
                  : `Once ${proposal.herName} opens your link and answers YES, she can send you a private letter here.`}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Proposal Analytics */}
      <section className="bg-white rounded-3xl p-6 sm:p-8 border border-[#F6D6DF] shadow-[0_12px_36px_-12px_rgba(190,45,86,0.10)] space-y-6">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#F8DFE6]">
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            Proposal Analytics
          </h2>
          <span className="text-xs font-mono text-[#8E6272]">/p/{proposal.proposalId}</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="space-y-1">
            <div className="text-xs text-[#8E6272]">Total Views</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-[#3B1D2A]">
              {proposal.viewCount}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-[#8E6272]">Answer Status</div>
            <div className="text-lg sm:text-xl font-semibold text-[#3B1D2A]">
              {answerLabel}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-[#8E6272]">NO Escape Attempts</div>
            <div className="text-2xl font-bold font-mono tabular-nums text-[#E13B67]">
              {proposal.escapeAttempts}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-[#8E6272]">First Opened</div>
            <div className="text-sm font-medium text-[#3B1D2A] tabular-nums">
              {formatTimestamp(proposal.firstOpenedAt)}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-[#8E6272]">Response Time</div>
            <div className="text-sm font-medium text-[#3B1D2A] tabular-nums">
              {formatTimestamp(proposal.respondedAt)}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-[#8E6272]">Love Letter Received</div>
            <div className="text-sm font-medium text-[#3B1D2A]">
              {proposal.hasLetter
                ? `Yes (${formatTimestamp(proposal.letterSentAt)})`
                : 'Not yet'}
            </div>
          </div>
        </div>
      </section>

      {/* Official Receipt Keepsake if Accepted */}
      {proposal.status === 'accepted' && (
        <section className="pt-2 space-y-4 text-center">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
              Valentine Receipt Keepsake
            </h2>
            <p className="text-xs text-[#8E6272]">
              Download or share your official keepsake
            </p>
          </div>
          <ValentineReceipt proposal={proposal} />
        </section>
      )}
    </main>
  );
}

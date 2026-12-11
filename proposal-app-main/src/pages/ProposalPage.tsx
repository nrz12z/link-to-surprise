import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Eye } from 'lucide-react';
import { CelebrationGifts } from '../components/CelebrationGifts';
import { FloatingHearts } from '../components/FloatingHearts';
import { ProposalCardInteractive } from '../components/ProposalCardInteractive';
import {
  recordEscapeAttempt,
  recordProposalView,
  submitProposalAnswer,
  subscribeToProposal,
} from '../services/proposalService';
import { ProposalDoc, ProposalStatus } from '../types';
import { usePageMeta } from '../utils/seo';

interface ProposalPageProps {
  proposalId: string;
  isPreview: boolean;
  onNavigate: (path: string) => void;
}

export function ProposalPage({ proposalId, isPreview, onNavigate }: ProposalPageProps) {
  const [proposal, setProposal] = useState<ProposalDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  usePageMeta({
    title: proposal ? `A Surprise for ${proposal.herName} — HeartNote` : 'Your HeartNote Surprise',
    description: 'Open a private personalized HeartNote card.',
    path: `/p/${proposalId}`,
    noindex: true,
  });

  const [localStatus, setLocalStatus] = useState<ProposalStatus | null>(null);
  const [localEscapes, setLocalEscapes] = useState<number>(0);
  const [localLetterSent, setLocalLetterSent] = useState(false);

  const viewRecordedRef = useRef(false);

  useEffect(() => {
    setLoading(true);
    setNotFound(false);
    setLocalStatus(null);
    setLocalEscapes(0);
    setLocalLetterSent(false);
    viewRecordedRef.current = false;

    const unsubscribe = subscribeToProposal(
      proposalId,
      (data) => {
        setLoading(false);
        if (!data) {
          setNotFound(true);
          setProposal(null);
          return;
        }
        setProposal(data);
        if (!isPreview) {
          setLocalEscapes((prev) => Math.max(prev, data.escapeAttempts ?? 0));
        }
      },
      () => {
        setLoading(false);
        setNotFound(true);
      }
    );

    return () => unsubscribe();
  }, [proposalId, isPreview]);

  useEffect(() => {
    if (!proposal || isPreview || viewRecordedRef.current) return;
    viewRecordedRef.current = true;
    recordProposalView(proposalId).catch((err) => {
      console.error('Failed to record proposal view:', err);
    });
  }, [proposal, proposalId, isPreview]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFE8EE] flex items-center justify-center p-4">
        <p className="text-sm font-medium text-[#8E5267]">Opening your HeartNote surprise...</p>
      </div>
    );
  }

  if (notFound || !proposal) {
    return (
      <div className="min-h-screen bg-[#FFE8EE] flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center space-y-4">
          <div className="text-4xl">💌</div>
          <h1 className="font-display text-2xl font-semibold text-[#7A1E3E]">
            Proposal not found
          </h1>
          <p className="text-sm text-[#8E5267] leading-relaxed">
            This proposal link may be invalid or may have been removed by its creator.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#E13B67] text-white text-sm font-semibold hover:bg-[#C92A54] transition-colors cursor-pointer"
          >
            Create Your Own Proposal ❤️
          </button>
        </div>
      </div>
    );
  }

  const effectiveStatus: ProposalStatus = isPreview
    ? localStatus ?? 'pending'
    : localStatus ?? proposal.status;

  const effectiveEscapes = isPreview
    ? localEscapes
    : Math.max(localEscapes, proposal.escapeAttempts ?? 0);

  const handleEscape = () => {
    const nextCount = effectiveEscapes + 1;
    setLocalEscapes(nextCount);
    if (
      !isPreview &&
      proposal.status === 'pending' &&
      (proposal.escapeAttempts ?? 0) < 999
    ) {
      recordEscapeAttempt(proposalId).catch((err) => {
        console.error('Escape tracking error:', err);
      });
    }
  };

  const handleAccept = () => {
    setLocalStatus('accepted');
    if (!isPreview && proposal.status === 'pending') {
      submitProposalAnswer(proposalId, 'accepted', effectiveEscapes).catch((err) => {
        console.error('Answer save error:', err);
      });
    }
  };

  const handleDecline = () => {
    setLocalStatus('declined');
    if (!isPreview && proposal.status === 'pending') {
      submitProposalAnswer(proposalId, 'declined', effectiveEscapes).catch((err) => {
        console.error('Answer save error:', err);
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#FFE8EE] relative overflow-x-hidden flex flex-col">
      {effectiveStatus === 'accepted' && <FloatingHearts />}

      {isPreview && (
        <div className="sticky top-0 z-30 bg-[#3B1D2A] text-white px-4 py-2.5 flex items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2 truncate">
            <Eye className="w-4 h-4 text-[#FF8FAB] shrink-0" />
            <span className="truncate">Preview mode — responses aren&apos;t saved</span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate(`/creator/${proposalId}`)}
            className="min-h-[36px] px-3 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Creator Page</span>
          </button>
        </div>
      )}

      {/* Single Unified Center Stage (no stacked boxes) */}
      <main className="relative z-20 flex-1 w-full max-w-3xl mx-auto px-4 py-6 flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {effectiveStatus === 'accepted' ? (
            <motion.div
              key="accepted-stage"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-full"
            >
              <CelebrationGifts
                proposal={{
                  ...proposal,
                  escapeAttempts: effectiveEscapes,
                }}
                isPreview={isPreview}
                localLetterSent={localLetterSent}
                onLetterSent={() => setLocalLetterSent(true)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="question-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25 }}
              className="w-full"
            >
              <ProposalCardInteractive
                proposal={proposal}
                status={effectiveStatus}
                escapeAttempts={effectiveEscapes}
                onEscapeAttempt={handleEscape}
                onAccept={handleAccept}
                onDecline={handleDecline}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <footer className="relative z-20 pb-4 px-4 text-center">
        <p className="text-xs font-medium text-[#9E6B7E] py-2">
          Made with HeartNote ♥
        </p>
      </footer>
    </div>
  );
}

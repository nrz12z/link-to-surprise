import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ExternalLink, Heart, Music } from 'lucide-react';
import { CuteIllustration } from './CuteIllustration';
import { LoveLetterForm } from './LoveLetterForm';
import { ValentineReceipt } from './ValentineReceipt';
import { ProposalDoc } from '../types';
import { extractYouTubeVideoId } from '../utils/proposalUtils';

interface CelebrationGiftsProps {
  proposal: Pick<
    ProposalDoc,
    | 'proposalId'
    | 'creatorUid'
    | 'herName'
    | 'myName'
    | 'question'
    | 'successHeading'
    | 'successMessage'
    | 'songUrl'
    | 'creatorLetter'
    | 'escapeAttempts'
    | 'hasLetter'
    | 'respondedAt'
  >;
  isPreview?: boolean;
  localLetterSent?: boolean;
  onLetterSent?: () => void;
  compact?: boolean;
}

function PinkGiftBoxSvg() {
  return (
    <svg viewBox="0 0 100 100" className="w-14 h-14 sm:w-20 sm:h-20 mx-auto select-none" aria-hidden="true">
      {/* Floating mini hearts */}
      <path d="M78 24 C78 20 83 18 85 21 C87 18 92 20 92 24 C92 28 85 33 85 33 C85 33 78 28 78 24 Z" fill="#FF7EA3" opacity="0.85" />
      <path d="M70 15 C70 12.5 73 11.5 74.5 13 C76 11.5 79 12.5 79 15 C79 17.5 74.5 20.5 74.5 20.5 C74.5 20.5 70 17.5 70 15 Z" fill="#FFB3C9" />

      {/* Ribbon Bow */}
      <path
        d="M50 30 C38 14 24 22 33 32 C38 37 46 34 50 31 Z"
        fill="#FF9EBB"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <path
        d="M50 30 C62 14 76 22 67 32 C62 37 54 34 50 31 Z"
        fill="#FF9EBB"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
      <circle cx="50" cy="31" r="4.5" fill="#FF6B98" stroke="#FFFFFF" strokeWidth="1.5" />

      {/* Gift Lid */}
      <rect x="20" y="32" width="60" height="14" rx="4" fill="#FFD1E0" stroke="#FF85AA" strokeWidth="2" />
      {/* Gift Body */}
      <rect x="24" y="46" width="52" height="38" rx="5" fill="#FFF0F5" stroke="#FF85AA" strokeWidth="2" />
      {/* Vertical Ribbon */}
      <rect x="44" y="32" width="12" height="52" fill="#FF8FB1" />
      {/* Cute Heart Tag on Box */}
      <path
        d="M68 62 C68 57 74 55 76 59 C78 55 84 57 84 62 C84 68 76 74 76 74 C76 74 68 68 68 62 Z"
        fill="#FF6B98"
        stroke="#FFFFFF"
        strokeWidth="2"
      />
    </svg>
  );
}

export function CelebrationGifts({
  proposal,
  isPreview = false,
  localLetterSent = false,
  onLetterSent,
  compact = false,
}: CelebrationGiftsProps) {
  const videoId = extractYouTubeVideoId(proposal.songUrl || '');
  const hasCreatorLetter = Boolean(proposal.creatorLetter?.trim());

  const isReplySent = Boolean(isPreview ? localLetterSent : proposal.hasLetter || localLetterSent);
  const [activeView, setActiveView] = useState<'song' | 'letter' | 'keepsake' | null>(null);
  const receiptRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const scrollTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!activeView) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveView(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeView]);

  const handleLetterSubmitted = () => {
    onLetterSent?.();
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => {
      setActiveView(null);
      scrollTimerRef.current = window.setTimeout(() => {
        receiptRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 180);
    }, 900);
  };

  return (
    <div
      className={`w-full max-w-2xl mx-auto text-center flex flex-col items-center justify-center ${
        compact ? 'py-4 px-2 space-y-5' : 'py-6 px-2 sm:px-4 space-y-6 sm:space-y-8'
      }`}
    >
      {/* Top Celebration Heading + Cute Kitty (All in One Unified Screen) */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="space-y-3"
      >
        <h2
          className={`font-display font-bold text-[#7A1E3E] leading-tight ${
            compact ? 'text-2xl' : 'text-3xl sm:text-4xl'
          }`}
        >
          I knew you&apos;d say yes 💕
        </h2>
        {proposal.successHeading && proposal.successHeading !== 'Yay! You made my day!' && (
          <p className="text-sm sm:text-base font-medium text-[#8E5267]">
            {proposal.successHeading}
          </p>
        )}
      </motion.div>

      <CuteIllustration mood="ecstatic" size={compact ? 'sm' : 'lg'} />

      {/* 3 Pastel Pink Gift Cards directly in the same screen */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-5 w-full max-w-xl">
        {/* GIFT 1: YouTube Song */}
        <motion.button
          type="button"
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setActiveView('song')}
          className="rounded-2xl sm:rounded-3xl bg-[#FDB8CE] hover:bg-[#FCA8C2] p-3 sm:p-5 shadow-[0_10px_24px_-10px_rgba(190,45,86,0.28)] transition-colors flex flex-col items-center justify-center gap-1.5 sm:gap-2.5 cursor-pointer min-h-[118px] sm:min-h-[156px]"
        >
          <PinkGiftBoxSvg />
          <div className="space-y-0.5">
            <div className="text-xs sm:text-base font-bold tracking-wide text-[#7A1E3E]">
              GIFT 1
            </div>
            <div className="text-[10px] sm:text-xs font-medium text-[#8E3A58]">
              {videoId ? 'Our Song' : 'Music'}
            </div>
          </div>
        </motion.button>

        {/* GIFT 2: Real Stationery Letter */}
        <motion.button
          type="button"
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setActiveView('letter')}
          className="rounded-2xl sm:rounded-3xl bg-[#FDB8CE] hover:bg-[#FCA8C2] p-3 sm:p-5 shadow-[0_10px_24px_-10px_rgba(190,45,86,0.28)] transition-colors flex flex-col items-center justify-center gap-1.5 sm:gap-2.5 cursor-pointer min-h-[118px] sm:min-h-[156px]"
        >
          <PinkGiftBoxSvg />
          <div className="space-y-0.5">
            <div className="text-xs sm:text-base font-bold tracking-wide text-[#7A1E3E]">
              GIFT 2
            </div>
            <div className="text-[10px] sm:text-xs font-medium text-[#8E3A58]">
              Letter
            </div>
          </div>
        </motion.button>

        {/* GIFT 3: Send Reply Letter */}
        <motion.button
          type="button"
          whileHover={{ y: -4, scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => setActiveView('keepsake')}
          className="rounded-2xl sm:rounded-3xl bg-[#FDB8CE] hover:bg-[#FCA8C2] p-3 sm:p-5 shadow-[0_10px_24px_-10px_rgba(190,45,86,0.28)] transition-colors flex flex-col items-center justify-center gap-1.5 sm:gap-2.5 cursor-pointer min-h-[118px] sm:min-h-[156px]"
        >
          <PinkGiftBoxSvg />
          <div className="space-y-0.5">
            <div className="text-xs sm:text-base font-bold tracking-wide text-[#7A1E3E]">
              GIFT 3
            </div>
            <div className="text-[10px] sm:text-xs font-medium text-[#8E3A58]">
              {isReplySent ? 'Letter Sent 💌' : 'Send Letter'}
            </div>
          </div>
        </motion.button>
      </div>

      {/* Valentine Receipt shown right in the Main Interface after she sends her letter */}
      <AnimatePresence>
        {isReplySent && (
          <motion.div
            ref={receiptRef}
            key="main-interface-receipt"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="w-full pt-2 flex flex-col items-center space-y-4"
          >
            <p className="text-sm font-semibold text-[#7A1E3E]">
              Your letter has been sent! 💌 Here is your official keepsake:
            </p>
            <ValentineReceipt proposal={proposal} letterSentOverride />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Focused Full-Screen Gift Views with Back Button */}
      <AnimatePresence>
        {/* GIFT 1 OVERLAY: Centered YouTube Music Video + Back button below */}
        {activeView === 'song' && (
          <motion.div
            key="overlay-song"
            role="dialog"
            aria-modal="true"
            aria-label="Dedicated Valentine Music Video"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#FFE8EE]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg flex flex-col items-center space-y-6 my-auto"
            >
              <div className="w-full bg-white rounded-3xl p-4 sm:p-6 border border-[#F6D6DF] shadow-[0_18px_50px_-14px_rgba(190,45,86,0.22)] space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Music className="w-4 h-4 text-[#E13B67] shrink-0" />
                    <h4 className="font-display text-base sm:text-lg font-semibold text-[#3B1D2A] truncate">
                      Our Song for {proposal.herName || 'You'}
                    </h4>
                  </div>
                  {videoId && (
                    <a
                      href={`https://www.youtube.com/watch?v=${videoId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#E13B67] hover:underline flex items-center gap-1 shrink-0"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                {videoId ? (
                  <div className="w-full aspect-video rounded-2xl overflow-hidden bg-[#1F0F16] border border-[#F2C6D3]">
                    <iframe
                      title="Dedicated Valentine Song"
                      src={`https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#FFF9FA] border border-[#F6DCE3] p-6 text-center space-y-2">
                    <p className="text-sm text-[#7A5161]">
                      No YouTube song link was added yet — just pure Valentine joy! 🎵
                    </p>
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => setActiveView(null)}
                className="min-h-[48px] min-w-[180px] px-8 py-3 rounded-2xl bg-[#3B1D2A] text-white text-sm font-semibold hover:bg-[#52293B] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* GIFT 2 OVERLAY: Full-Screen Auto-Adjusting Real A4 Stationery Letter + Back button below */}
        {activeView === 'letter' && (
          <motion.div
            key="overlay-letter"
            role="dialog"
            aria-modal="true"
            aria-label="Personal Valentine Letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#FFE8EE]/95 backdrop-blur-md flex flex-col items-center justify-center p-3 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-4xl max-h-full flex flex-col items-center gap-4 sm:gap-5"
            >
              <article className="relative w-full max-h-[calc(100dvh-7rem)] overflow-y-auto rounded-2xl bg-[#FFFDF7] border border-[#EAD9CE] shadow-[0_22px_55px_-16px_rgba(92,51,68,0.24)] flex flex-col text-left">
                <div
                  aria-hidden="true"
                  className="sticky top-0 z-10 h-2.5 w-full shrink-0 bg-[repeating-linear-gradient(135deg,#E13B67_0px,#E13B67_12px,#FFFDF7_12px,#FFFDF7_20px,#FF9EB5_20px,#FF9EB5_32px,#FFFDF7_32px,#FFFDF7_40px)] opacity-85"
                />

                <div className="relative p-5 sm:p-10 md:p-12 flex flex-col justify-between gap-6">
                  <div
                    aria-hidden="true"
                    className="absolute top-5 right-5 sm:top-8 sm:right-8 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#E13B67] border-[3px] border-[#F7B2C4] shadow-sm flex items-center justify-center text-white rotate-6"
                  >
                    <Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-white" />
                  </div>

                  <div className="space-y-5">
                    <div className="pr-16 space-y-1.5">
                      <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#A27483]">
                        Personal Letter
                      </div>
                      <h4 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B1D2A]">
                        Dear {proposal.herName?.trim() || 'You'},
                      </h4>
                    </div>

                    <div
                      className="font-display text-base sm:text-lg text-[#3B1D2A] leading-[36px] whitespace-pre-wrap break-words min-h-[180px]"
                      style={{
                        backgroundImage:
                          'repeating-linear-gradient(to bottom, transparent 0px, transparent 35px, rgba(216, 191, 198, 0.45) 35px, rgba(216, 191, 198, 0.45) 36px)',
                      }}
                    >
                      {hasCreatorLetter
                        ? proposal.creatorLetter.trim()
                        : `Thank you for saying YES and making my day unforgettable. Every little moment with you feels special, and I cannot wait to make more memories together. ❤️`}
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-end shrink-0">
                    <div className="text-right">
                      <div className="text-xs sm:text-sm text-[#9E6B7E]">With all my heart,</div>
                      <div className="font-display text-xl sm:text-2xl font-semibold text-[#D8345F]">
                        {proposal.myName?.trim() || 'Yours ❤️'}
                      </div>
                    </div>
                  </div>
                </div>
              </article>

              <button
                type="button"
                onClick={() => setActiveView(null)}
                className="min-h-[48px] min-w-[180px] px-8 py-3 rounded-2xl bg-[#3B1D2A] text-white text-sm font-semibold hover:bg-[#52293B] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            </motion.div>
          </motion.div>
        )}

        {/* GIFT 3 OVERLAY: Reply Letter Form + Back button (returns to Main Interface with Receipt on send) */}
        {activeView === 'keepsake' && (
          <motion.div
            key="overlay-keepsake"
            role="dialog"
            aria-modal="true"
            aria-label="Send Your Reply Letter"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 bg-[#FFE8EE]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md flex flex-col items-center space-y-6 my-auto py-4"
            >
              <LoveLetterForm
                proposalId={proposal.proposalId}
                creatorUid={proposal.creatorUid}
                herName={proposal.herName}
                alreadySent={isReplySent}
                isPreview={isPreview}
                onLetterSent={handleLetterSubmitted}
              />

              <button
                type="button"
                onClick={() => setActiveView(null)}
                className="min-h-[48px] min-w-[180px] px-8 py-3 rounded-2xl bg-[#3B1D2A] text-white text-sm font-semibold hover:bg-[#52293B] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

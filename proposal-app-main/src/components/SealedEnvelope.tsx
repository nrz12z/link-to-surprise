import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MailOpen, Heart } from 'lucide-react';
import { LoveLetterDoc } from '../types';
import { formatTimestamp } from '../utils/proposalUtils';

interface SealedEnvelopeProps {
  herName: string;
  letter: LoveLetterDoc | null;
  initiallyOpened: boolean;
  onOpenEnvelope: () => Promise<void>;
}

export function SealedEnvelope({
  herName,
  letter,
  initiallyOpened,
  onOpenEnvelope,
}: SealedEnvelopeProps) {
  const [isOpen, setIsOpen] = useState(initiallyOpened);
  const [opening, setOpening] = useState(false);

  const handleOpen = async () => {
    if (isOpen || opening) return;
    setOpening(true);
    setIsOpen(true);
    try {
      if (!initiallyOpened) {
        await onOpenEnvelope();
      }
    } catch (err) {
      console.error('Could not record envelope open state:', err);
    } finally {
      setOpening(false);
    }
  };

  return (
    <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-[#F6D6DF] shadow-[0_12px_36px_-12px_rgba(190,45,86,0.12)]">
      {!isOpen ? (
        <div className="text-center space-y-5">
          <div className="space-y-1.5">
            <div className="text-xs font-semibold tracking-wide text-[#E13B67]">
              New Love Letter Received
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#3B1D2A]">
              A reply from {herName} has arrived! 💌
            </h3>
            <p className="text-sm text-[#7A5161]">
              Tap the wax seal below to open her private letter.
            </p>
          </div>

          <button
            type="button"
            onClick={handleOpen}
            className="group relative mx-auto block w-full max-w-[300px] focus:outline-none cursor-pointer"
            aria-label="Open sealed love letter envelope"
          >
            <motion.div
              whileHover={{ scale: 1.03, y: -3 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.2 }}
              className="relative h-44 rounded-2xl bg-[#FFE9EF] border-2 border-[#F3B9C9] shadow-[0_14px_30px_-10px_rgba(225,59,103,0.25)] overflow-hidden flex items-center justify-center"
            >
              {/* Envelope Flap SVG */}
              <svg
                viewBox="0 0 300 110"
                className="absolute top-0 left-0 w-full h-28 pointer-events-none"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 0 L150 96 L300 0 Z"
                  fill="#FFD5E1"
                  stroke="#F3B9C9"
                  strokeWidth="2"
                />
              </svg>

              {/* Wax Seal Button */}
              <motion.div
                animate={{ scale: [1, 1.07, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10 w-14 h-14 rounded-full bg-[#E13B67] border-4 border-[#F8A5BA] shadow-md flex items-center justify-center text-white"
              >
                <Heart className="w-6 h-6 fill-white" />
              </motion.div>

              <span className="absolute bottom-3 text-xs font-semibold text-[#9E5068]">
                Tap to unseal
              </span>
            </motion.div>
          </button>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key="opened-letter"
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-5"
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#F8DFE6]">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#FFF0F4] text-[#E13B67] flex items-center justify-center shrink-0">
                  <MailOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-[#3B1D2A]">
                    Letter from {letter?.senderName || herName}
                  </h3>
                  <p className="text-xs text-[#8E6272] tabular-nums">
                    {letter?.createdAt ? formatTimestamp(letter.createdAt) : 'Just now'}
                  </p>
                </div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.4 }}
              className="rounded-2xl bg-[#FFF9FA] border border-[#F6DCE3] p-5 sm:p-6"
            >
              {letter ? (
                <p className="text-base text-[#3B1D2A] leading-relaxed whitespace-pre-wrap break-words">
                  {letter.message}
                </p>
              ) : (
                <p className="text-sm text-[#8E6272]">Loading her message...</p>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}

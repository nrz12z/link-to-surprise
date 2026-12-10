import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Send } from 'lucide-react';
import { FIELD_LIMITS } from '../types';
import { submitLoveLetter } from '../services/proposalService';

interface LoveLetterFormProps {
  proposalId: string;
  creatorUid: string;
  herName: string;
  alreadySent: boolean;
  isPreview?: boolean;
  onLetterSent?: () => void;
}

export function LoveLetterForm({
  proposalId,
  creatorUid,
  herName,
  alreadySent,
  isPreview = false,
  onLetterSent,
}: LoveLetterFormProps) {
  const [message, setMessage] = useState('');
  const [senderName, setSenderName] = useState(herName);
  const [submitting, setSubmitting] = useState(false);
  const [sentLocally, setSentLocally] = useState(alreadySent);
  const [error, setError] = useState<string | null>(null);

  const isSent = sentLocally || alreadySent;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || submitting) return;
    setError(null);
    setSubmitting(true);

    try {
      if (!isPreview) {
        await submitLoveLetter(proposalId, creatorUid, senderName || herName, message);
      }
      setSentLocally(true);
      onLetterSent?.();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not send your letter. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (isSent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-[#F6D6DF] shadow-[0_12px_36px_-12px_rgba(190,45,86,0.12)] text-center"
      >
        <motion.div
          initial={{ scale: 0.5, rotate: -12 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 18 }}
          className="w-14 h-14 rounded-2xl bg-[#FFF0F4] text-[#E13B67] flex items-center justify-center mx-auto mb-4"
        >
          <Check className="w-7 h-7 stroke-[2.5]" />
        </motion.div>
        <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#3B1D2A] mb-2">
          Your letter has been sent! 💌
        </h3>
        <p className="text-sm text-[#7A5161] leading-relaxed">
          It&apos;s sealed safely in an envelope waiting for them to open.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.15 }}
      className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-[#F6D6DF] shadow-[0_12px_36px_-12px_rgba(190,45,86,0.12)]"
    >
      <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#3B1D2A] mb-1.5 text-center">
        Would you like to write something for me? 💌
      </h3>
      <p className="text-sm text-[#7A5161] text-center mb-5">
        Only the person who sent this card can read your private reply.
      </p>

      <div className="space-y-4">
        <div>
          <label htmlFor="letter-sender" className="block text-xs font-semibold text-[#7A5161] mb-1.5">
            Signed by
          </label>
          <input
            id="letter-sender"
            type="text"
            value={senderName}
            maxLength={FIELD_LIMITS.herName}
            onChange={(e) => setSenderName(e.target.value)}
            placeholder="Your name"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border border-[#F2C6D3] bg-[#FFF9FA] text-[#3B1D2A] text-sm focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 focus:border-[#E13B67]"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="letter-message" className="block text-xs font-semibold text-[#7A5161]">
              Your sweet note
            </label>
            <span className="text-xs font-mono tabular-nums text-[#9E6B7E]">
              {message.length}/{FIELD_LIMITS.letterMessage}
            </span>
          </div>
          <textarea
            id="letter-message"
            rows={4}
            required
            value={message}
            maxLength={FIELD_LIMITS.letterMessage}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write something sweet..."
            className="w-full px-4 py-3 rounded-2xl border border-[#F2C6D3] bg-[#FFF9FA] text-[#3B1D2A] text-base sm:text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 focus:border-[#E13B67] resize-y"
          />
        </div>

        {error && (
          <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-3 py-2">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={submitting || !message.trim()}
          className="w-full min-h-[48px] px-6 py-3 rounded-2xl bg-[#E13B67] text-white font-semibold text-sm sm:text-base hover:bg-[#C92A54] disabled:opacity-50 transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-[0_8px_20px_-6px_rgba(225,59,103,0.45)]"
        >
          <Send className="w-4 h-4" />
          <span>{submitting ? 'Sending...' : 'Send My Letter ❤️'}</span>
        </button>
      </div>
    </motion.form>
  );
}

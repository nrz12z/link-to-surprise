import React, { useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, Sparkles, Lock, Music, Mail } from 'lucide-react';
import { createProposal } from '../services/proposalService';
import { FIELD_LIMITS, ProposalFormValues } from '../types';
import {
  buildPublicProposalUrl,
  buildWhatsAppShareUrl,
  extractYouTubeVideoId,
  getCreatorId,
} from '../utils/proposalUtils';

interface ProposalCreatorProps {
  values: ProposalFormValues;
  onChange: (next: ProposalFormValues) => void;
  onNavigate: (path: string) => void;
}

export function ProposalCreator({ values, onChange, onNavigate }: ProposalCreatorProps) {
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createdId, setCreatedId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showCustomize, setShowCustomize] = useState(true);

  const updateField = <K extends keyof ProposalFormValues>(
    field: K,
    val: ProposalFormValues[K]
  ) => {
    onChange({ ...values, [field]: val });
  };

  const trimmedSongUrl = values.songUrl.trim();
  const validSongId = extractYouTubeVideoId(trimmedSongUrl);
  const hasInvalidSongUrl = Boolean(trimmedSongUrl) && !validSongId;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!values.herName.trim()) {
      setError("Please enter her name so we can personalize the card.");
      return;
    }

    if (hasInvalidSongUrl) {
      setError("Please enter a valid YouTube link (e.g., https://youtu.be/... or https://www.youtube.com/watch?v=...) or leave it blank.");
      return;
    }

    setCreating(true);
    try {
      const newId = await createProposal(getCreatorId(), values);
      setCreatedId(newId);
    } catch (err) {
      let msg = 'Could not generate your proposal. Please try again.';
      if (err instanceof Error) {
        try {
          const parsed = JSON.parse(err.message);
          msg = parsed?.error || err.message;
        } catch {
          msg = err.message;
        }
      }
      setError(msg);
    } finally {
      setCreating(false);
    }
  };

  const publicUrl = createdId ? buildPublicProposalUrl(createdId) : '';

  const handleCopy = async () => {
    if (!publicUrl) return;
    try {
      await navigator.clipboard.writeText(publicUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  if (createdId) {
    return (
      <div className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-[#F6D6DF] shadow-[0_12px_36px_-12px_rgba(190,45,86,0.14)] space-y-6">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#E13B67]">
            Proposal Ready
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3B1D2A]">
            Your Valentine link is ready! 💌
          </h2>
          <p className="text-sm text-[#7A5161] leading-relaxed">
            Send this link to <span className="font-semibold text-[#3B1D2A]">{values.herName}</span>. She won&apos;t need an account to open it or write you a letter.
          </p>
        </div>

        {/* Shareable URL Box */}
        <div className="rounded-2xl bg-[#FFF9FA] border border-[#F2C6D3] p-3.5 flex flex-col sm:flex-row sm:items-center gap-3">
          <input
            type="text"
            readOnly
            value={publicUrl}
            aria-label="Shareable proposal link"
            onFocus={(e) => e.target.select()}
            className="w-full bg-transparent text-xs sm:text-sm font-mono text-[#3B1D2A] focus:outline-none truncate"
          />
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#E13B67] text-white text-sm font-semibold hover:bg-[#C92A54] transition-colors shrink-0 flex items-center justify-center gap-2 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4" />
                <span>Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Link</span>
              </>
            )}
          </button>
        </div>

        {/* Share & Preview Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <a
            href={buildWhatsAppShareUrl(values.herName, publicUrl)}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#16A34A] text-white text-sm font-semibold hover:bg-[#15803D] transition-colors flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Share on WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onNavigate(`/p/${createdId}?preview=1`)}
            className="min-h-[48px] px-4 py-3 rounded-2xl bg-[#FFF0F4] border border-[#F2C6D3] text-[#3B1D2A] text-sm font-semibold hover:bg-[#FFE3EB] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <ExternalLink className="w-4 h-4 text-[#E13B67]" />
            <span>Preview Card</span>
          </button>
        </div>

        <div className="pt-4 border-t border-[#F8DFE6] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onNavigate(`/creator/${createdId}`)}
            className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#3B1D2A] text-white text-sm font-semibold hover:bg-[#52293B] transition-colors flex items-center justify-center gap-2 cursor-pointer"
          >
            <Lock className="w-4 h-4" />
            <span>Open Private Reply &amp; Analytics</span>
          </button>

          <button
            type="button"
            onClick={() => setCreatedId(null)}
            className="min-h-[44px] px-3 py-2 text-sm font-medium text-[#7A5161] hover:text-[#3B1D2A] transition-colors cursor-pointer"
          >
            Create another
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full bg-white rounded-3xl p-6 sm:p-8 border border-[#F6D6DF] shadow-[0_12px_36px_-12px_rgba(190,45,86,0.12)] space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="her-name" className="block text-xs font-semibold text-[#5C3344] mb-1.5">
            Her Name <span className="text-[#E13B67]">*</span>
          </label>
          <input
            id="her-name"
            type="text"
            required
            maxLength={FIELD_LIMITS.herName}
            value={values.herName}
            onChange={(e) => updateField('herName', e.target.value)}
            placeholder="e.g., Maya"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border border-[#F2C6D3] bg-[#FFF9FA] text-[#3B1D2A] text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 focus:border-[#E13B67]"
          />
        </div>

        <div>
          <label htmlFor="my-name" className="block text-xs font-semibold text-[#5C3344] mb-1.5">
            My Name <span className="text-[#9E6B7E] font-normal">(optional)</span>
          </label>
          <input
            id="my-name"
            type="text"
            maxLength={FIELD_LIMITS.myName}
            value={values.myName}
            onChange={(e) => updateField('myName', e.target.value)}
            placeholder="e.g., Alex"
            className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border border-[#F2C6D3] bg-[#FFF9FA] text-[#3B1D2A] text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 focus:border-[#E13B67]"
          />
        </div>
      </div>

      {/* YES-Reveal Surprises: YouTube Song + Creator's Letter */}
      <div className="space-y-4 pt-3 border-t border-[#F8DFE6]">
        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label htmlFor="song-url" className="flex items-center gap-1.5 text-xs font-semibold text-[#5C3344]">
              <Music className="w-3.5 h-3.5 text-[#E13B67]" />
              <span>YouTube Song Link <span className="text-[#9E6B7E] font-normal">(revealed after YES)</span></span>
            </label>
            {validSongId && (
              <span className="text-[11px] font-semibold text-[#16A34A]">Valid YouTube link</span>
            )}
          </div>
          <input
            id="song-url"
            type="url"
            maxLength={FIELD_LIMITS.songUrl}
            value={values.songUrl}
            onChange={(e) => updateField('songUrl', e.target.value)}
            placeholder="https://www.youtube.com/watch?v=..."
            className={`w-full min-h-[48px] px-4 py-2.5 rounded-2xl border bg-[#FFF9FA] text-[#3B1D2A] text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 ${
              hasInvalidSongUrl ? 'border-[#EF4444]' : 'border-[#F2C6D3] focus:border-[#E13B67]'
            }`}
          />
          {hasInvalidSongUrl && (
            <p className="mt-1 text-[11px] text-[#B91C1C]">
              Paste a standard youtube.com or youtu.be link.
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <label htmlFor="creator-letter" className="flex items-center gap-1.5 text-xs font-semibold text-[#5C3344]">
              <Mail className="w-3.5 h-3.5 text-[#E13B67]" />
              <span>Letter For Her <span className="text-[#9E6B7E] font-normal">(revealed after YES)</span></span>
            </label>
            <span className="text-[11px] font-mono tabular-nums text-[#9E6B7E]">
              {values.creatorLetter.length}/{FIELD_LIMITS.creatorLetter}
            </span>
          </div>
          <textarea
            id="creator-letter"
            rows={3}
            maxLength={FIELD_LIMITS.creatorLetter}
            value={values.creatorLetter}
            onChange={(e) => updateField('creatorLetter', e.target.value)}
            placeholder="Write a sweet letter she can unwrap right after clicking YES..."
            className="w-full px-4 py-2.5 rounded-2xl border border-[#F2C6D3] bg-[#FFF9FA] text-[#3B1D2A] text-base sm:text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 focus:border-[#E13B67] resize-y"
          />
        </div>
      </div>

      <div className="pt-1">
        <button
          type="button"
          onClick={() => setShowCustomize((v) => !v)}
          className="text-xs font-semibold text-[#D8345F] hover:text-[#B02249] transition-colors cursor-pointer py-1"
        >
          {showCustomize ? 'Hide card wording options' : 'Customize card wording'}
        </button>
      </div>

      {showCustomize && (
        <div className="space-y-4 pt-1 border-t border-[#F8DFE6]">
          <div className="pt-3">
            <label htmlFor="greeting-text" className="block text-xs font-semibold text-[#5C3344] mb-1.5">
              Greeting Text
            </label>
            <input
              id="greeting-text"
              type="text"
              required
              maxLength={FIELD_LIMITS.greeting}
              value={values.greeting}
              onChange={(e) => updateField('greeting', e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border border-[#F2C6D3] bg-[#FFF9FA] text-[#3B1D2A] text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 focus:border-[#E13B67]"
            />
          </div>

          <div>
            <label htmlFor="proposal-question" className="block text-xs font-semibold text-[#5C3344] mb-1.5">
              Proposal Question
            </label>
            <input
              id="proposal-question"
              type="text"
              required
              maxLength={FIELD_LIMITS.question}
              value={values.question}
              onChange={(e) => updateField('question', e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border border-[#F2C6D3] bg-[#FFF9FA] text-[#3B1D2A] text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 focus:border-[#E13B67]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="yes-btn-text" className="block text-xs font-semibold text-[#5C3344] mb-1.5">
                YES Button
              </label>
              <input
                id="yes-btn-text"
                type="text"
                required
                maxLength={FIELD_LIMITS.yesText}
                value={values.yesText}
                onChange={(e) => updateField('yesText', e.target.value)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border border-[#F2C6D3] bg-[#FFF9FA] text-[#3B1D2A] text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 focus:border-[#E13B67]"
              />
            </div>

            <div>
              <label htmlFor="no-btn-text" className="block text-xs font-semibold text-[#5C3344] mb-1.5">
                NO Button
              </label>
              <input
                id="no-btn-text"
                type="text"
                required
                maxLength={FIELD_LIMITS.noText}
                value={values.noText}
                onChange={(e) => updateField('noText', e.target.value)}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border border-[#F2C6D3] bg-[#FFF9FA] text-[#3B1D2A] text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 focus:border-[#E13B67]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="success-heading" className="block text-xs font-semibold text-[#5C3344] mb-1.5">
              Success Heading
            </label>
            <input
              id="success-heading"
              type="text"
              required
              maxLength={FIELD_LIMITS.successHeading}
              value={values.successHeading}
              onChange={(e) => updateField('successHeading', e.target.value)}
              className="w-full min-h-[48px] px-4 py-2.5 rounded-2xl border border-[#F2C6D3] bg-[#FFF9FA] text-[#3B1D2A] text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 focus:border-[#E13B67]"
            />
          </div>

          <div>
            <label htmlFor="success-message" className="block text-xs font-semibold text-[#5C3344] mb-1.5">
              Success Message
            </label>
            <textarea
              id="success-message"
              rows={2}
              required
              maxLength={FIELD_LIMITS.successMessage}
              value={values.successMessage}
              onChange={(e) => updateField('successMessage', e.target.value)}
              className="w-full px-4 py-2.5 rounded-2xl border border-[#F2C6D3] bg-[#FFF9FA] text-[#3B1D2A] text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E13B67]/30 focus:border-[#E13B67] resize-none"
            />
          </div>
        </div>
      )}

      {error && (
        <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-3.5 py-2.5">
          {error}
        </p>
      )}

      <div className="pt-1">
        <button
          type="submit"
          disabled={creating}
          className="w-full min-h-[52px] px-6 py-3.5 rounded-2xl bg-[#E13B67] text-white font-semibold text-base hover:bg-[#C92A54] disabled:opacity-60 transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer shadow-[0_12px_24px_-8px_rgba(225,59,103,0.5)]"
        >
          <Sparkles className="w-4 h-4" />
          <span>{creating ? 'Creating your surprise...' : 'Generate My Proposal 💌'}</span>
        </button>
      </div>
    </form>
  );
}

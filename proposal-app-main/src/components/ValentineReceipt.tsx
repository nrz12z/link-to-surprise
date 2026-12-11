import { useRef, useState } from 'react';
import { Download, Share2, Check } from 'lucide-react';
import { ProposalDoc } from '../types';
import { buildPublicProposalUrl, formatTimestamp } from '../utils/proposalUtils';

interface ValentineReceiptProps {
  proposal: Pick<
    ProposalDoc,
    | 'proposalId'
    | 'myName'
    | 'herName'
    | 'question'
    | 'escapeAttempts'
    | 'hasLetter'
    | 'respondedAt'
  >;
  letterSentOverride?: boolean;
}

function ZigZagEdge({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 320 12"
      preserveAspectRatio="none"
      className={`w-full h-3 block ${flip ? 'rotate-180' : ''}`}
      aria-hidden="true"
    >
      <path
        d="M0 12 L8 0 L16 12 L24 0 L32 12 L40 0 L48 12 L56 0 L64 12 L72 0 L80 12 L88 0 L96 12 L104 0 L112 12 L120 0 L128 12 L136 0 L144 12 L152 0 L160 12 L168 0 L176 12 L184 0 L192 12 L200 0 L208 12 L216 0 L224 12 L232 0 L240 12 L248 0 L256 12 L264 0 L272 12 L280 0 L288 12 L296 0 L304 12 L312 0 L320 12 Z"
        fill="#FFFDF9"
      />
    </svg>
  );
}

export function ValentineReceipt({ proposal, letterSentOverride }: ValentineReceiptProps) {
  const receiptRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

  const hasLetter = Boolean(letterSentOverride ?? proposal.hasLetter);
  const fromLabel = proposal.myName?.trim() || 'Your Secret Admirer';

  const handleDownloadPng = async () => {
    if (!receiptRef.current || downloading) return;
    setDownloading(true);
    try {
      const { toPng } = await import('html-to-image');
      const dataUrl = await toPng(receiptRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#FFF5F7',
      });
      const link = document.createElement('a');
      const safeName = (proposal.herName || 'valentine').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      link.download = `valentine-receipt-${safeName}.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      console.error('Failed to export receipt PNG:', err);
    } finally {
      setDownloading(false);
    }
  };

  const handleShareReceipt = async () => {
    const publicUrl = buildPublicProposalUrl(proposal.proposalId);
    const shareText = `Official Valentine Receipt for ${proposal.herName} ❤️ Answer: YES!`;

    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Valentine Receipt ❤️',
          text: shareText,
          url: publicUrl,
        });
        setShareFeedback('Shared!');
      } else {
        await navigator.clipboard.writeText(`${shareText} ${publicUrl}`);
        setShareFeedback('Copied!');
      }
    } catch {
      try {
        await navigator.clipboard.writeText(`${shareText} ${publicUrl}`);
        setShareFeedback('Copied!');
      } catch {
        setShareFeedback('Ready to share');
      }
    } finally {
      setTimeout(() => setShareFeedback(null), 2200);
    }
  };

  return (
    <div className="w-full flex flex-col items-center">
      {/* Thermal Receipt Paper Container */}
      <div
        ref={receiptRef}
        className="w-full max-w-[340px] filter drop-shadow-[0_10px_24px_rgba(59,29,42,0.10)]"
      >
        <ZigZagEdge />
        <div className="receipt-paper px-6 py-5 font-mono text-xs text-[#3B1D2A] border-x border-[#EFE3E6]">
          <div className="text-center pb-4 border-b border-dashed border-[#D8BFC6]">
            <div className="text-sm font-semibold tracking-[0.14em] text-[#3B1D2A]">
              VALENTINE RECEIPT
            </div>
            <div className="text-[11px] text-[#8E6272] mt-1 tabular-nums">
              {proposal.respondedAt ? formatTimestamp(proposal.respondedAt) : 'Issued Today'}
            </div>
          </div>

          <div className="py-4 space-y-2.5 border-b border-dashed border-[#D8BFC6]">
            <div className="flex justify-between gap-3">
              <span className="text-[#8E6272] shrink-0">From:</span>
              <span className="font-medium text-right break-words">{fromLabel}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#8E6272] shrink-0">To:</span>
              <span className="font-medium text-right break-words">{proposal.herName}</span>
            </div>
            <div className="pt-1">
              <div className="text-[#8E6272] mb-0.5">Question:</div>
              <div className="font-medium text-[#3B1D2A] break-words">{proposal.question}</div>
            </div>
          </div>

          <div className="py-4 space-y-2.5 border-b border-dashed border-[#D8BFC6]">
            <div className="flex justify-between gap-3">
              <span className="text-[#8E6272]">Answer:</span>
              <span className="font-semibold text-[#E13B67]">YES ❤️</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#8E6272]">Escape Attempts:</span>
              <span className="font-semibold tabular-nums">{proposal.escapeAttempts}</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-[#8E6272]">Love Letter:</span>
              <span className="font-medium">{hasLetter ? 'Sent 💌' : 'Not sent'}</span>
            </div>
          </div>

          <div className="pt-4 text-center space-y-2">
            <div className="text-[11px] text-[#8E6272]">Verdict:</div>
            <div className="font-semibold text-[#3B1D2A] leading-snug">
              YOU MADE SOMEONE VERY HAPPY!
            </div>
            <div className="pt-2 flex items-center justify-center gap-1.5 text-xs font-semibold tracking-widest text-[#E13B67]">
              <span>OFFICIAL</span>
              <span>❤️</span>
            </div>
            <div className="pt-1 text-[10px] tracking-[0.25em] text-[#B89AA3]">
              * * * * * * * * * * *
            </div>
          </div>
        </div>
        <ZigZagEdge flip />
      </div>

      {/* Receipt Actions */}
      <div className="w-full max-w-[340px] grid grid-cols-2 gap-3 mt-5">
        <button
          type="button"
          onClick={handleDownloadPng}
          disabled={downloading}
          className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-white border border-[#F2C6D3] text-[#3B1D2A] text-xs sm:text-sm font-semibold hover:bg-[#FFF0F4] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
        >
          <Download className="w-4 h-4 text-[#E13B67]" />
          <span>{downloading ? 'Saving...' : 'Download PNG'}</span>
        </button>

        <button
          type="button"
          onClick={handleShareReceipt}
          className="min-h-[48px] px-4 py-2.5 rounded-2xl bg-[#3B1D2A] text-white text-xs sm:text-sm font-semibold hover:bg-[#52293B] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
        >
          {shareFeedback ? (
            <>
              <Check className="w-4 h-4 text-[#FF8FAB]" />
              <span>{shareFeedback}</span>
            </>
          ) : (
            <>
              <Share2 className="w-4 h-4" />
              <span>Share Receipt</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}

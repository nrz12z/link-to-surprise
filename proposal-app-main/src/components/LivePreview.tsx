import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
import { ProposalFormValues, ProposalStatus } from '../types';
import { CelebrationGifts } from './CelebrationGifts';
import { ProposalCardInteractive } from './ProposalCardInteractive';

interface LivePreviewProps {
  values: ProposalFormValues;
}

export function LivePreview({ values }: LivePreviewProps) {
  const [previewStatus, setPreviewStatus] = useState<ProposalStatus>('pending');
  const [previewEscapes, setPreviewEscapes] = useState(0);
  const [previewLetterSent, setPreviewLetterSent] = useState(false);

  const resetPreview = () => {
    setPreviewStatus('pending');
    setPreviewEscapes(0);
    setPreviewLetterSent(false);
  };

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#3B1D2A]">
            Live Card Preview
          </h2>
          <p className="text-xs text-[#8E6272]">
            Try hovering or tapping the buttons below
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-[#F2C6D3]">
          <button
            type="button"
            onClick={() => setPreviewStatus('pending')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer min-h-[36px] ${
              previewStatus === 'pending'
                ? 'bg-[#E13B67] text-white'
                : 'text-[#7A5161] hover:text-[#3B1D2A]'
            }`}
          >
            Question
          </button>
          <button
            type="button"
            onClick={() => setPreviewStatus('accepted')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer min-h-[36px] ${
              previewStatus === 'accepted'
                ? 'bg-[#E13B67] text-white'
                : 'text-[#7A5161] hover:text-[#3B1D2A]'
            }`}
          >
            YES Gifts
          </button>
          <button
            type="button"
            onClick={resetPreview}
            title="Reset preview"
            aria-label="Reset preview"
            className="p-1.5 text-[#8E6272] hover:text-[#3B1D2A] rounded-lg transition-colors cursor-pointer min-h-[36px] min-w-[36px] flex items-center justify-center"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="rounded-3xl bg-[#FFE8EE] border border-[#F6D6DF] p-4 sm:p-6 min-h-[410px] flex items-center justify-center overflow-hidden">
        {previewStatus === 'accepted' ? (
          <CelebrationGifts
            proposal={{
              proposalId: 'preview',
              creatorUid: 'preview',
              herName: values.herName || 'Someone Special',
              myName: values.myName,
              question: values.question,
              successHeading: values.successHeading,
              successMessage: values.successMessage,
              songUrl: values.songUrl,
              creatorLetter: values.creatorLetter,
              escapeAttempts: previewEscapes,
              hasLetter: previewLetterSent,
              respondedAt: null,
            }}
            isPreview
            localLetterSent={previewLetterSent}
            onLetterSent={() => setPreviewLetterSent(true)}
            compact
          />
        ) : (
          <ProposalCardInteractive
            proposal={values}
            status={previewStatus}
            escapeAttempts={previewEscapes}
            onEscapeAttempt={() => setPreviewEscapes((c) => c + 1)}
            onAccept={() => setPreviewStatus('accepted')}
            onDecline={() => setPreviewStatus('declined')}
            compact
          />
        )}
      </div>
    </div>
  );
}

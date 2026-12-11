import { useEffect, useState } from 'react';
import { Copy, Check, Mail, Plus, Trash2, ArrowRight } from 'lucide-react';
import { deleteProposal, subscribeToCreatorProposals } from '../services/proposalService';
import { ProposalDoc } from '../types';
import { buildPublicProposalUrl, formatTimestamp, getCreatorId } from '../utils/proposalUtils';
import { usePageMeta } from '../utils/seo';

interface CreatorDashboardPageProps {
  onNavigate: (path: string) => void;
}

export function CreatorDashboardPage({ onNavigate }: CreatorDashboardPageProps) {
  const [proposals, setProposals] = useState<ProposalDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  usePageMeta({
    title: 'My Proposals — HeartNote',
    description: 'Manage your HeartNote proposal links, view counts, and sealed reply envelopes.',
    path: '/dashboard',
    noindex: true,
  });

  useEffect(() => {
    setLoading(true);
    const unsubscribe = subscribeToCreatorProposals(getCreatorId(), (items) => {
      setProposals(items);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleCopy = async (id: string) => {
    try {
      await navigator.clipboard.writeText(buildPublicProposalUrl(id));
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(null);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await deleteProposal(id);
    } catch (err) {
      console.error('Failed to delete proposal:', err);
    }
  };

  if (loading) {
    return (
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-3xl p-8 border border-[#F6D6DF] text-center text-sm text-[#8E6272]">
          Loading your proposals...
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#3B1D2A]">
            My Proposals
          </h1>
          <p className="text-sm text-[#7A5161]">
            Track views, answers, and unseal private love letters.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-[#E13B67] text-white text-sm font-semibold hover:bg-[#C92A54] transition-colors flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>New Proposal</span>
        </button>
      </div>

      {proposals.length === 0 ? (
        <div className="bg-white rounded-3xl p-10 border border-[#F6D6DF] text-center space-y-4">
          <div className="text-3xl">💌</div>
          <h2 className="font-display text-xl font-semibold text-[#3B1D2A]">
            No proposals created yet
          </h2>
          <p className="text-sm text-[#7A5161] max-w-sm mx-auto">
            Create your first personalized Valentine proposal and share the link in seconds.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#E13B67] text-white text-sm font-semibold hover:bg-[#C92A54] transition-colors cursor-pointer"
          >
            Create a Proposal ❤️
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {proposals.map((item) => {
            const statusText =
              item.status === 'accepted'
                ? 'Accepted ❤️'
                : item.status === 'declined'
                  ? 'Declined'
                  : 'Pending';

            return (
              <div
                key={item.proposalId}
                className="bg-white rounded-3xl p-6 border border-[#F6D6DF] shadow-[0_10px_30px_-14px_rgba(190,45,86,0.12)] flex flex-col justify-between gap-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="font-display text-xl font-semibold text-[#3B1D2A] truncate">
                      For {item.herName}
                    </h2>
                    {item.hasLetter && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#E13B67] shrink-0">
                        <Mail className="w-3.5 h-3.5" />
                        <span>{item.letterOpened ? 'Letter read' : 'New letter!'}</span>
                      </span>
                    )}
                  </div>

                  <p className="text-sm text-[#5C3344] line-clamp-2">{item.question}</p>

                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#8E6272] tabular-nums pt-1">
                    <span className="font-semibold text-[#3B1D2A]">{statusText}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.viewCount} views</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.escapeAttempts} escapes</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatTimestamp(item.createdAt)}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#F8DFE6]">
                  <button
                    type="button"
                    onClick={() => onNavigate(`/creator/${item.proposalId}`)}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#3B1D2A] text-white text-xs sm:text-sm font-semibold hover:bg-[#52293B] transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <span>{item.hasLetter && !item.letterOpened ? 'Open Envelope' : 'View Details'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(item.proposalId)}
                      aria-label="Copy public proposal link"
                      className="min-h-[44px] min-w-[44px] px-3 rounded-xl border border-[#F2C6D3] text-[#3B1D2A] text-xs font-semibold hover:bg-[#FFF0F4] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      {copiedId === item.proposalId ? (
                        <Check className="w-4 h-4 text-[#16A34A]" />
                      ) : (
                        <Copy className="w-4 h-4 text-[#E13B67]" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(item.proposalId)}
                      aria-label="Delete proposal"
                      title="Delete proposal"
                      className="min-h-[44px] min-w-[44px] rounded-xl border border-[#F2C6D3] text-[#9E6B7E] hover:text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

import { Mail, ArrowLeft, HeartHandshake } from 'lucide-react';

interface ContactPageProps {
  onNavigate: (path: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  return (
    <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="mb-6">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6272] hover:text-[#3B1D2A] transition-colors cursor-pointer py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </button>
      </div>

      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-[#F6D6DF] shadow-[0_12px_36px_-12px_rgba(190,45,86,0.12)] space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E13B67]">
            <HeartHandshake className="w-4 h-4" />
            <span>Get in Touch</span>
          </div>
          <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#3B1D2A]">
            Contact Us
          </h1>
          <p className="text-sm sm:text-base text-[#7A5161] leading-relaxed">
            Have a question, feedback, partnership inquiry, or a privacy request about HeartNote?
            Send us an email directly and we&apos;ll get back to you as soon as possible.
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFF9FA] border border-[#F2C6D3] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-[#FFF0F4] text-[#E13B67] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#9E6B7E]">
                Email Support
              </div>
              <a
                href="mailto:neerzthapa1@gmail.com"
                className="text-base sm:text-lg font-semibold text-[#3B1D2A] hover:text-[#E13B67] transition-colors break-all"
              >
                neerzthapa1@gmail.com
              </a>
            </div>
          </div>

          <a
            href="mailto:neerzthapa1@gmail.com"
            className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#E13B67] text-white text-sm font-semibold hover:bg-[#C92A54] transition-colors inline-flex items-center justify-center gap-2 shrink-0 shadow-[0_8px_20px_-6px_rgba(225,59,103,0.4)]"
          >
            <Mail className="w-4 h-4" />
            <span>Email Us</span>
          </a>
        </div>

        <div className="pt-4 border-t border-[#F8DFE6] text-xs sm:text-sm text-[#8E6272] leading-relaxed">
          Looking for information about data handling or advertising? Read our{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/privacy');
            }}
            className="font-semibold text-[#E13B67] underline underline-offset-2"
          >
            Privacy Policy
          </a>
          .
        </div>
      </section>
    </main>
  );
}

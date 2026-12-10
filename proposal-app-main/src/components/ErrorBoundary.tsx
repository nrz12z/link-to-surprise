import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error.message || 'Something unexpected happened.',
    };
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage = 'Something went wrong while loading this page.';
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error) {
          if (String(parsed.error).includes('Quota exceeded')) {
            friendlyMessage = 'Daily database quota exceeded. Please try again tomorrow.';
          } else if (String(parsed.error).includes('permission')) {
            friendlyMessage = 'You do not have permission to view or update this item.';
          } else {
            friendlyMessage = String(parsed.error);
          }
        }
      } catch {
        friendlyMessage = this.state.message;
      }

      return (
        <div className="min-h-screen bg-[#FFF5F7] flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-3xl p-8 text-center shadow-[0_12px_36px_-12px_rgba(190,45,86,0.14)] border border-[#F8D7E0]">
            <div className="w-12 h-12 rounded-2xl bg-[#FFF0F3] text-[#D8345F] flex items-center justify-center mx-auto mb-4 text-xl">
              💌
            </div>
            <h2 className="font-display text-xl font-semibold text-[#3B1D2A] mb-2">
              Oops, a little hiccup
            </h2>
            <p className="text-sm text-[#7A5161] mb-6 leading-relaxed">
              {friendlyMessage}
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#E13B67] text-white font-semibold text-sm hover:bg-[#C92A54] transition-colors cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

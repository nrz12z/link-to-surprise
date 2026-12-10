import { useEffect, useRef } from 'react';
import { AD_CONFIG, hasAdSenseConfig } from '../config/ads';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdBannerProps {
  className?: string;
}

function ensureAdSenseScript(client: string) {
  const existing = document.querySelector<HTMLScriptElement>(
    'script[data-heartnote-adsense="true"]'
  );
  if (existing) return;

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(client)}`;
  script.crossOrigin = 'anonymous';
  script.dataset.heartnoteAdsense = 'true';
  document.head.appendChild(script);
}

export function AdBanner({ className = '' }: AdBannerProps) {
  const pushedRef = useRef(false);
  const configured = hasAdSenseConfig();

  useEffect(() => {
    if (!configured || pushedRef.current) return;
    ensureAdSenseScript(AD_CONFIG.adsenseClient);
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
      pushedRef.current = true;
    } catch {
      // Ignore AdSense push errors in local/ad-blocked environments
    }
  }, [configured]);

  if (!configured) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`w-full overflow-hidden rounded-2xl bg-white border border-[#F6D6DF] p-3 sm:p-4 ${className}`}
    >
      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9E6B7E] text-center mb-2">
        Advertisement
      </div>
      <ins
        className="adsbygoogle block"
        style={{ display: 'block' }}
        data-ad-client={AD_CONFIG.adsenseClient}
        data-ad-slot={AD_CONFIG.adsenseBannerSlot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </aside>
  );
}

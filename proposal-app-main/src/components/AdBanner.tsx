import { useEffect, useRef } from 'react';
import { AD_CONFIG, hasAdSenseConfig, isAdAllowedOnPath } from '../config/ads';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdBannerProps {
  className?: string;
  pathname?: string;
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

export function AdBanner({ className = '', pathname }: AdBannerProps) {
  const pushedRef = useRef(false);
  const currentPath =
    pathname ?? (typeof window !== 'undefined' ? window.location.pathname : '');
  const allowedPath = isAdAllowedOnPath(currentPath);
  const configured = hasAdSenseConfig() && allowedPath;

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

  // Never render placeholder, test, or unapproved ad containers.
  if (!configured) {
    return null;
  }

  return (
    <aside
      aria-label="Advertisement"
      className={`w-full overflow-hidden rounded-2xl bg-[#FFFDFD] border border-[#F6D6DF] p-4 sm:p-5 ${className}`}
    >
      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#9E6B7E] text-center mb-2.5">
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

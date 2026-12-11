const PLACEHOLDER_CLIENTS = new Set(['', 'ca-pub-XXXXXXXXXXXXXXXX', 'ca-pub-0000000000000000']);
const PLACEHOLDER_SLOTS = new Set(['', '1234567890']);

export const AD_CONFIG = {
  // Manual AdSense display unit configuration.
  // Keep VITE_ADSENSE_ENABLED="true" only after AdSense site approval.
  adsenseEnabled:
    (import.meta.env.VITE_ADSENSE_ENABLED as string | undefined)?.trim().toLowerCase() === 'true',
  adsenseClient: (import.meta.env.VITE_ADSENSE_CLIENT as string | undefined)?.trim() || '',
  adsenseBannerSlot: (import.meta.env.VITE_ADSENSE_BANNER_SLOT as string | undefined)?.trim() || '',
} as const;

export function hasAdSenseConfig(): boolean {
  if (!AD_CONFIG.adsenseEnabled) return false;
  if (PLACEHOLDER_CLIENTS.has(AD_CONFIG.adsenseClient)) return false;
  if (PLACEHOLDER_SLOTS.has(AD_CONFIG.adsenseBannerSlot)) return false;

  return (
    /^ca-pub-\d{16}$/.test(AD_CONFIG.adsenseClient) &&
    /^\d{6,20}$/.test(AD_CONFIG.adsenseBannerSlot)
  );
}

/**
 * Ads are strictly restricted to individual substantial informational article pages
 * (/guides/<slug>) and must never render on interactive tools, generated proposal
 * links, celebration/thank-you screens, navigation indexes, or error pages.
 */
export function isAdAllowedOnPath(pathname: string): boolean {
  return /^\/guides\/[a-z0-9-]+\/?$/.test(pathname);
}

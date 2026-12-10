export const AD_CONFIG = {
  // Google AdSense display banner (VITE_ADSENSE_CLIENT and VITE_ADSENSE_BANNER_SLOT)
  adsenseClient: (import.meta.env.VITE_ADSENSE_CLIENT as string | undefined)?.trim() || '',
  adsenseBannerSlot: (import.meta.env.VITE_ADSENSE_BANNER_SLOT as string | undefined)?.trim() || '',
} as const;

export function hasAdSenseConfig(): boolean {
  return Boolean(AD_CONFIG.adsenseClient && AD_CONFIG.adsenseBannerSlot);
}

'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { startVisitTracking } from '@/lib/analytics/marketplaceVisits';

/**
 * Records Marketplace visits and sessions (lib/analytics/marketplaceVisits.ts) on the public pages, not the
 * signed-in dashboard. It counts every visitor, whatever they chose on the cookie banner (the banner and the
 * privacy policy's Cookies section say so). Moving between public pages keeps the same session running.
 */
export default function MarketplaceVisitTracker() {
  const pathname = usePathname();
  const active = !pathname.startsWith('/dashboard');

  useEffect(() => {
    if (!active) return;
    return startVisitTracking();
  }, [active]);

  return null;
}

'use client';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Suspense, useState } from 'react';
import { Toaster } from 'sonner';
import CookieConsentBanner from '@/components/CookieConsentBanner';
import MarketplaceVisitTracker from '@/components/MarketplaceVisitTracker';

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            retry: 1,
            refetchOnWindowFocus: false,
          },
        },
      })
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <CookieConsentBanner />
      {/* usePathname() is only known at request time; Suspense keeps it from blocking prerendering. */}
      <Suspense fallback={null}>
        <MarketplaceVisitTracker />
      </Suspense>
      <Toaster position="top-right" richColors />
    </QueryClientProvider>
  );
}

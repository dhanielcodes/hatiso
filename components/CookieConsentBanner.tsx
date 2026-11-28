'use client';

import Link from 'next/link';
import { Cookie } from 'lucide-react';
import { setCookieConsent, useCookieConsent } from '@/lib/consent/cookieConsent';

/**
 * Cookie banner shown on a visitor's first visit, on every page, until they pick "Accept all" or
 * "Essential only". The choice is kept in this browser (see lib/consent/cookieConsent.ts).
 */
export default function CookieConsentBanner() {
  const consent = useCookieConsent();
  // undefined: still hydrating; a saved choice: already answered.
  if (consent !== null) return null;

  return (
    <section
      aria-label="Cookie consent"
      className="hz-rise fixed inset-x-4 bottom-4 z-[90] mx-auto max-w-xl rounded-2xl border border-white/10 bg-ink-662 p-5 text-white shadow-2xl sm:right-auto sm:left-6 sm:bottom-6 sm:mx-0 sm:p-6"
    >
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-brand-361">
          <Cookie aria-hidden="true" className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-bold">We use cookies</h2>
          <p className="mt-1 text-sm leading-relaxed text-slate-300">
            Essential cookies keep Hatiso working and secure. With your permission we&apos;ll also use analytics
            cookies to see how the site is used and improve it.{' '}
            <Link href="/privacy#cookies" className="font-semibold text-white underline underline-offset-2 hover:text-brand-361">
              Cookie policy
            </Link>
          </p>
        </div>
      </div>
      <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => setCookieConsent('essential')}
          className="hz-press rounded-xl border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
        >
          Essential only
        </button>
        <button
          type="button"
          onClick={() => setCookieConsent('all')}
          className="hz-press rounded-xl bg-brand-305 px-5 py-2.5 text-sm font-bold text-on-brand hover:bg-brand-370"
        >
          Accept all
        </button>
      </div>
    </section>
  );
}

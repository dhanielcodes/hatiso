'use client';

import { useSyncExternalStore } from 'react';

/**
 * Cookie consent, chosen on the first visit through the cookie banner and kept in this browser (localStorage).
 * - 'all': essential and analytics cookies.
 * - 'essential': only what the site needs to work (session, theme, security).
 * - null: not chosen yet, so the banner shows.
 * Anything that sets analytics cookies should check `getCookieConsent() === 'all'` (or `useCookieConsent()`) first.
 */
export type CookieConsent = 'all' | 'essential';

export const COOKIE_CONSENT_KEY = 'hasito_cookie_consent';

const listeners = new Set<() => void>();
// Used when storage is blocked (private mode, blocked site data), so the banner still closes for this visit.
let memoryChoice: CookieConsent | null = null;

export function getCookieConsent(): CookieConsent | null {
  try {
    const stored = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (stored === 'all' || stored === 'essential') return stored;
  } catch {
    // Storage unavailable: fall back to this visit's choice.
  }
  return memoryChoice;
}

export function setCookieConsent(choice: CookieConsent) {
  memoryChoice = choice;
  try {
    localStorage.setItem(COOKIE_CONSENT_KEY, choice);
  } catch {
    // Storage unavailable: the choice lasts for this visit only.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Another tab making the choice closes the banner here too.
  const onStorage = (event: StorageEvent) => {
    if (event.key === COOKIE_CONSENT_KEY) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

/** The saved choice; `undefined` during server rendering and hydration (not known yet). */
export function useCookieConsent(): CookieConsent | null | undefined {
  return useSyncExternalStore(subscribe, getCookieConsent, () => undefined);
}

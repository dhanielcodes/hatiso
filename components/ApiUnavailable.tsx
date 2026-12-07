'use client';

import { useIsFetching, useQueryClient } from '@tanstack/react-query';
import { CloudOff, RotateCw } from 'lucide-react';

/**
 * Shown in place of data that couldn't load on a public page (usually because the backend is down), instead of
 * error toasts (lib/api/axios.ts skips those for public page loads). "Try again" calls every endpoint the page
 * uses again (all active queries), so one button recovers the whole page.
 *
 * `tone="dark"` for Carbon sections (Popular Categories); the default suits white or Cloud backgrounds.
 */
export default function ApiUnavailable({
  tone = 'light',
  title = "We can't reach Hatiso right now",
  className = '',
}: {
  tone?: 'light' | 'dark';
  title?: string;
  className?: string;
}) {
  const queryClient = useQueryClient();
  const retrying = useIsFetching() > 0;
  const dark = tone === 'dark';

  return (
    <div
      role="alert"
      className={`flex flex-col items-center gap-3 rounded-xl border border-dashed px-6 py-10 text-center ${
        dark ? 'border-grey-800 text-cloud' : 'border-grey-150 bg-white text-carbon'
      } ${className}`}
    >
      <span
        className={`flex h-11 w-11 items-center justify-center rounded-full ${dark ? 'bg-graphite text-silver' : 'bg-cloud text-grey-600'}`}
      >
        <CloudOff className="h-5 w-5" aria-hidden="true" />
      </span>
      <div>
        <h3 className="text-base font-semibold">{title}</h3>
        <p className={`mt-1 text-sm ${dark ? 'text-silver' : 'text-grey-600'}`}>
          Please come back later, or try again now.
        </p>
      </div>
      <button
        type="button"
        disabled={retrying}
        onClick={() => void queryClient.refetchQueries({ type: 'active' })}
        className={`hz-press mt-1 inline-flex min-h-11 items-center gap-2 rounded-[10px] px-5 text-sm font-medium disabled:cursor-wait disabled:opacity-70 ${
          dark ? 'bg-cloud text-carbon hover:bg-white' : 'bg-carbon text-cloud hover:bg-graphite'
        }`}
      >
        <RotateCw className={`h-4 w-4 ${retrying ? 'animate-spin' : ''}`} aria-hidden="true" />
        {retrying ? 'Trying again…' : 'Try again'}
      </button>
    </div>
  );
}

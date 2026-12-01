'use client';

import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import type { LegalDoc } from './legalContent';

/**
 * Terms of use or privacy policy in a pop-up, so people can read it without leaving a form (Create your account).
 * Escape, the close button or a click outside closes it. `onAgree`, when given, adds an "I agree" button.
 * It renders into <body>, so an animated parent (which would confine `position: fixed`) can't trap it.
 */
export default function LegalDialog({
  doc,
  onClose,
  onAgree,
}: {
  doc: LegalDoc;
  onClose: () => void;
  onAgree?: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    // Keep the page behind still while the pop-up is open.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      root.style.overflow = previous;
    };
  }, [onClose]);

  return createPortal(
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-carbon/60 px-4 py-6 sm:py-10"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="legal-title"
        className="hz-pop flex max-h-full w-full max-w-[640px] flex-col overflow-hidden rounded-[14px] bg-white text-carbon shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-grey-100 px-6 py-5">
          <div className="min-w-0">
            <h2 id="legal-title" className="text-xl font-semibold tracking-[-0.01em]">
              {doc.title}
            </h2>
            <p className="mt-1 text-xs text-grey-600">Last updated {doc.updated}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="hz-press flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cloud text-carbon hover:bg-grey-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
          <p className="text-sm leading-relaxed text-grey-700">{doc.intro}</p>
          <p className="mt-4 rounded-xl border border-grey-100 bg-cloud px-4 py-3 text-xs text-grey-700">
            This is placeholder text for the preview. It isn&apos;t a binding agreement and will be replaced with the
            final version before launch.
          </p>
          <div className="mt-6 space-y-7">
            {doc.sections.map((section, index) => (
              <section key={section.id}>
                <h3 className="text-base font-semibold">
                  {index + 1}. {section.title}
                </h3>
                <div className="mt-2 space-y-3 text-sm leading-relaxed text-grey-700 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
                  {section.body}
                </div>
              </section>
            ))}
          </div>
        </div>

        <div className="flex flex-col-reverse gap-2.5 border-t border-grey-100 px-6 py-4 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="hz-press inline-flex min-h-11 items-center justify-center rounded-[10px] border border-grey-150 bg-white px-5 text-sm font-medium hover:border-grey-400"
          >
            Close
          </button>
          {onAgree && (
            <button
              type="button"
              onClick={onAgree}
              className="hz-press inline-flex min-h-11 items-center justify-center rounded-[10px] bg-carbon px-5 text-sm font-medium text-cloud hover:bg-graphite"
            >
              I agree
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}

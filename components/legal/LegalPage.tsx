import type { ReactNode } from 'react';
import Link from 'next/link';
import Navbar from '@/components/marketplace/Navbar';
import Footer from '@/components/marketplace/Footer';

export type LegalSection = {
  /** Anchor id, used by the contents list (e.g. "cookies" → /privacy#cookies). */
  id: string;
  title: string;
  body: ReactNode;
};

/**
 * Shared layout for the legal pages (/terms, /privacy): dark header with the navbar, a contents list that
 * sticks on wide screens, and the numbered sections. The copy is placeholder text until legal signs it off.
 */
export default function LegalPage({
  title,
  intro,
  updated,
  sections,
}: {
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <div className="flex min-h-screen flex-col bg-ink-662 text-white">
      <div className="relative overflow-hidden bg-ink-662">
        <Navbar />
        <div className="relative z-10 mx-auto max-w-4xl px-4 pt-8 pb-14 text-center sm:px-6 sm:pt-12 sm:pb-16">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-361">Legal</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">{intro}</p>
          <p className="mt-4 text-xs text-slate-400">Last updated {updated}</p>
        </div>
      </div>

      <section className="bg-surface py-14 text-slate-900 sm:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 sm:px-8 lg:grid-cols-[220px_1fr] lg:gap-16 lg:px-14">
          <nav aria-label="On this page" className="lg:sticky lg:top-8 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">On this page</p>
            <ol className="mt-3 space-y-2 text-sm">
              {sections.map((section, index) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className="text-slate-600 transition-colors hover:text-brand-361">
                    {index + 1}. {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 max-w-3xl">
            <p className="mb-10 rounded-xl border border-slate-200 bg-tone-56 px-4 py-3 text-sm text-slate-600">
              This is placeholder text for the preview. It isn&apos;t a binding agreement and will be replaced
              with the final version before launch.
            </p>
            <div className="space-y-10">
              {sections.map((section, index) => (
                <article key={section.id} id={section.id} className="scroll-mt-8">
                  <h2 className="text-xl font-bold text-ink-737 sm:text-2xl">
                    {index + 1}. {section.title}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600 sm:text-base [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
                    {section.body}
                  </div>
                </article>
              ))}
            </div>
            <p className="mt-12 border-t border-slate-200 pt-6 text-sm text-slate-600">
              Questions about this page?{' '}
              <Link href="/contact" className="font-semibold text-brand-361 hover:underline">
                Contact us
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

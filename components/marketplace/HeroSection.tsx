'use client';

import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Check,
  Globe,
  Lock,
  Dices,
  ShieldCheck,
  Smartphone,
  Tv,
  Wifi,
  Zap,
} from 'lucide-react';

/** How long each hero message stays before the next one comes in. */
const SLIDE_MS = 4500;

/** The hero messages. Each one lights up its tile on the right (Main board, final design). */
const SLIDES = [
  {
    id: 'services',
    title: 'One app, every service',
    tail: 'you rely on.',
    body: 'Discover digital services from trusted providers, manage your banking, and get things done. All from one place. No account required to start.',
  },
  {
    id: 'bank',
    title: 'Your bank, without',
    tail: 'the bank queue.',
    body: 'Check balances, move money and manage your account securely, right from Hatiso.',
  },
] as const;

/** The services Hatiso offers (see lib/digitalServices/categoryServices.ts). */
const SERVICES = [
  { name: 'Airtime', Icon: Smartphone },
  { name: 'Data', Icon: Wifi },
  { name: 'Electricity', Icon: Zap },
  { name: 'Cable TV', Icon: Tv },
  { name: 'Internet', Icon: Globe },
  { name: 'Education', Icon: BookOpen },
  { name: 'Insurance', Icon: ShieldCheck },
  { name: 'Betting', Icon: Dices },
];

const BANK_STEPS = ['Confirm your phone number', "Sign in on your bank's own app", 'Check balances and move money'];

/**
 * Home hero: the headline on the left and two tiles on the right (services and banking). The headline rotates
 * every SLIDE_MS; the matching tile lights up with a progress bar, and picking a tile shows its message.
 */
export default function HeroSection() {
  const [active, setActive] = useState(0);
  // Bumped on every change so the progress bar restarts even when the same tile is picked again.
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setActive((current) => (current + 1) % SLIDES.length);
      setCycle((c) => c + 1);
    }, SLIDE_MS);
    return () => clearTimeout(timer);
  }, [cycle]);

  const pick = (index: number) => {
    setActive(index);
    setCycle((c) => c + 1);
  };

  const slide = SLIDES[active];

  const tileClass = (index: number) =>
    `hz-lift group relative min-w-0 overflow-hidden rounded-2xl border text-left transition-[opacity,border-color] duration-400 ${
      index === active ? 'border-grey-700 opacity-100' : 'border-transparent opacity-55 hover:opacity-80'
    }`;

  const progress = (index: number, light = false) => (
    <span
      aria-hidden="true"
      className={`absolute top-3 right-4 left-4 z-10 h-[3px] overflow-hidden rounded-full ${light ? 'bg-grey-150' : 'bg-cloud/15'}`}
    >
      {index === active && (
        <span
          key={cycle}
          className={`hz-fill absolute inset-0 rounded-full ${light ? 'bg-carbon' : 'bg-cloud'}`}
          style={{ '--fill-ms': `${SLIDE_MS}ms` } as React.CSSProperties}
        />
      )}
    </span>
  );

  return (
    <section id="top" className="overflow-hidden bg-carbon text-cloud">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 pt-12 pb-16 sm:px-8 sm:pt-16 sm:pb-24 lg:grid-cols-12 lg:gap-12 lg:px-14 lg:pt-20">
        {/* Headline: changes with the active tile */}
        <div className="lg:col-span-5">
          <div key={slide.id} className="hz-swap flex flex-col gap-5" aria-live="polite">
            <h1 className="text-[clamp(40px,5.4vw,72px)] leading-[1.02] font-semibold tracking-[-0.04em] text-balance">
              {slide.title} <span className="text-highlight">{slide.tail}</span>
            </h1>
            <p className="max-w-[460px] text-[15px] leading-relaxed text-pretty text-silver">{slide.body}</p>
          </div>
        </div>

        {/* Two tiles, one per message */}
        <div className="hz-rise grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7" style={{ '--d': 2 } as React.CSSProperties}>
          <button
            type="button"
            aria-label="Every service"
            aria-pressed={active === 0}
            onClick={() => pick(0)}
            className={`${tileClass(0)} flex min-h-[360px] flex-col justify-between gap-5 bg-graphite px-4.5 pt-8 pb-4.5`}
          >
            {progress(0)}
            <span className="flex w-full items-center justify-between text-xs">
              <span className="font-medium text-grey-400">Services</span>
              <span className="text-grey-500">{SERVICES.length} and counting</span>
            </span>
            <span className="grid w-full grid-cols-2 gap-2">
              {SERVICES.map(({ name, Icon }) => (
                <span
                  key={name}
                  className="flex min-h-11 items-center gap-2 rounded-lg border border-grey-900 bg-carbon px-3 text-[13px] font-medium text-cloud"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0 text-silver" strokeWidth={1.8} aria-hidden="true" />
                  {name}
                </span>
              ))}
            </span>
            <span className="text-sm leading-snug font-medium">Bills to banking, without switching apps.</span>
          </button>

          <button
            type="button"
            aria-label="Your bank"
            aria-pressed={active === 1}
            onClick={() => pick(1)}
            className={`${tileClass(1)} flex min-h-[360px] flex-col justify-between gap-5 bg-cloud px-4.5 pt-8 pb-4.5 text-carbon`}
          >
            {progress(1, true)}
            <span className="flex w-full items-center justify-between text-xs text-grey-600">
              <span className="font-medium">Banking</span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3 w-3" aria-hidden="true" />
                Secure hand-off
              </span>
            </span>
            <span className="flex w-full flex-col gap-2.5">
              <span className="flex items-center gap-3 rounded-xl border border-grey-100 bg-white p-3">
                {/* The bank's own colour, inside its own card */}
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-status-success text-xs font-semibold text-white">
                  GM
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span className="truncate text-sm font-semibold">Grassroots MFB</span>
                  <span className="truncate text-xs text-grey-600">Opening the bank&apos;s app</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-status-success">
                  <span className="h-1.5 w-1.5 rounded-full bg-status-success" />
                  Ready
                </span>
              </span>
              {BANK_STEPS.map((step) => (
                <span key={step} className="flex items-center gap-2.5 px-1 text-[13px] text-grey-800">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-carbon text-cloud">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {step}
                </span>
              ))}
            </span>
            <span className="text-sm leading-snug font-medium">Your bank, without the bank queue. We never see your login.</span>
          </button>
        </div>
      </div>
    </section>
  );
}

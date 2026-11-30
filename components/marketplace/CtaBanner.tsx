"use client";

import React from "react";
import Link from "next/link";

interface CtaBannerProps {
  secondaryButtonText?: string;
  secondaryButtonHref?: string;
}

export default function CtaBanner({
  secondaryButtonText = "Pay a bill",
  secondaryButtonHref = "/#popular-categories",
}: CtaBannerProps) {
  return (
    <section className="bg-carbon text-cloud">
      <div className="mx-auto max-w-7xl px-4 pt-16 pb-4 sm:px-8 sm:pt-24 lg:px-14">
        <div className="hz-reveal relative overflow-hidden rounded-2xl bg-graphite px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* Faint contour lines */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full text-white/[0.04]"
            viewBox="0 0 1000 400"
            preserveAspectRatio="none"
            fill="none"
            stroke="currentColor"
          >
            <path d="M -40 60 C 120 20, 160 220, 60 300 C 0 350, 40 420, 80 440" strokeWidth="22" />
            <path d="M 940 -20 C 860 100, 820 220, 930 300 C 990 350, 960 430, 990 460" strokeWidth="20" />
            <path d="M 880 -40 C 800 90, 760 230, 870 320" strokeWidth="12" />
          </svg>

          <div className="relative mx-auto flex max-w-[620px] flex-col items-center gap-3">
            <h2 className="text-[clamp(30px,3.6vw,44px)] leading-[1.08] font-semibold tracking-[-0.03em]">
              Ready when <span className="text-highlight">you are.</span>
            </h2>
            <p className="text-sm leading-relaxed text-silver sm:text-[15px]">
              Create a free account in minutes, or pay as a guest right now.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/auth/register"
                className="hz-press inline-flex min-h-10 items-center rounded-[10px] bg-cloud px-4 text-sm font-medium text-carbon hover:bg-white"
              >
                Create a free account
              </Link>
              <Link
                href={secondaryButtonHref}
                className="hz-press inline-flex min-h-10 items-center rounded-[10px] border border-grey-700 px-4 text-sm font-medium hover:border-grey-400"
              >
                {secondaryButtonText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useMarketplacePageConfiguration, useSectionVisible } from "@/lib/queries/useMarketplace";
import { useUiStore, type SolutionsTab } from "@/lib/store/uiStore";

interface SlideData {
  badge: string;
  title: string[];
  description: string;
  buttonText: string;
  buttonHref: string;
  imageSrc: string;
  imageAlt: string;
  imagePosition: "left" | "right";
  hasTransactionsGauge?: boolean;
}

const INDIVIDUAL_SLIDES: SlideData[] = [
  {
    badge: "For individuals",
    title: ["Pay for what you", "need, instantly"],
    description:
      "Bills, airtime, transfers, and merchant payments settled in seconds, no extra apps required.",
    buttonText: "Create your account now",
    buttonHref: "/auth/register",
    imageSrc: "/images/market-place/pay-for-what-you-need.png",
    imageAlt: "Track spending across every service",
    imagePosition: "right",
    hasTransactionsGauge: true,
  },
  {
    badge: "For individuals",
    title: ["Built around your", "everyday life"],
    description:
      "From paying bills to managing your money, Hatiso brings the services you use most into one secure account.",
    buttonText: "Create your account now",
    buttonHref: "/auth/register",
    imageSrc: "/images/market-place/built-aroung-your-everyday-life.png",
    imageAlt: "Built around your everyday life payment flows",
    imagePosition: "left",
  },
];

const BUSINESS_SLIDES: SlideData[] = [
  {
    badge: "For businesses",
    title: ["Put your services in front", "of every Hatiso user"],
    description:
      "Onboard your business onto Hatiso and reach people already looking for services like yours.",
    buttonText: "Contact Us",
    buttonHref: "/contact",
    // Same image as the second business slide, so both business slides match.
    imageSrc: "/images/market-place/manage-your-transactions.png",
    imageAlt: "Put your services in front of every Hatiso user",
    imagePosition: "right",
  },
  {
    badge: "For businesses",
    title: ["Manage your transactions", "in one dashboard"],
    description:
      "See every payment, transfer, and order across services in a single, up-to-date view.",
    buttonText: "Contact Us",
    buttonHref: "/contact",
    imageSrc: "/images/market-place/manage-your-transactions.png",
    imageAlt: "Manage your transactions in one dashboard",
    imagePosition: "left",
  },
];

/**
 * Personal and Business solutions behind a Personal | Business switch (final design). The page configuration
 * controls each tab: AUDIENCE is Personal and BUSINESS is Business. With one hidden the switch goes and the other
 * shows alone; with both hidden the section goes.
 * /#personal and /#business open that tab and scroll here; the navbar's "For Business" link uses the latter.
 */
export default function SolutionsSection() {
  const showPersonal = useSectionVisible("AUDIENCE");
  const showBusiness = useSectionVisible("BUSINESS");
  const { isPending } = useMarketplacePageConfiguration();
  const chosenTab = useUiStore((state) => state.solutionsTab);
  const setTab = useUiStore((state) => state.setSolutionsTab);
  const activeTab: SolutionsTab = showPersonal && showBusiness ? chosenTab : showPersonal ? "personal" : "business";
  const [individualSlide, setIndividualSlide] = useState(0);
  const [businessSlide, setBusinessSlide] = useState(0);
  const [isHoveredIndividual, setIsHoveredIndividual] = useState(false);
  const [isHoveredBusiness, setIsHoveredBusiness] = useState(false);

  // Auto-advance the shown tab's slides every 4.2 seconds, pausing on hover
  useEffect(() => {
    if (activeTab !== "personal" || isHoveredIndividual) return;
    const timer = setInterval(() => {
      setIndividualSlide((prev) => (prev + 1) % INDIVIDUAL_SLIDES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [activeTab, isHoveredIndividual]);

  useEffect(() => {
    if (activeTab !== "business" || isHoveredBusiness) return;
    const timer = setInterval(() => {
      setBusinessSlide((prev) => (prev + 1) % BUSINESS_SLIDES.length);
    }, 4200);
    return () => clearInterval(timer);
  }, [activeTab, isHoveredBusiness]);

  // Landing on /#personal or /#business: open that tab, and scroll here once the page configuration has loaded
  // (the section only renders then, so the browser couldn't scroll to it on load).
  useEffect(() => {
    if (isPending) return;
    const hash = window.location.hash;
    if (hash !== "#personal" && hash !== "#business") return;
    setTab(hash === "#business" ? "business" : "personal");
    const frame = requestAnimationFrame(() => {
      document.getElementById("solutions")?.scrollIntoView({ block: "start" });
    });
    return () => cancelAnimationFrame(frame);
  }, [isPending, setTab]);

  const chooseTab = (tab: SolutionsTab) => {
    setTab(tab);
    if (tab === "personal") setIndividualSlide(0);
    else setBusinessSlide(0);
  };

  if (!showPersonal && !showBusiness) return null;

  return (
    <section
      id="solutions"
      className="relative scroll-mt-4 bg-white px-4 py-20 sm:px-8 sm:py-24 lg:px-14 text-carbon overflow-hidden lg:overflow-visible"
    >
      {/* Link targets: /#personal and /#business land on the section (the tab is picked above) */}
      <span id="personal" aria-hidden="true" className="absolute top-0" />
      <span id="business" aria-hidden="true" className="absolute top-0" />
      <div className="mx-auto max-w-7xl">
        {/* Personal | Business switch, only when both tabs are visible */}
        {showPersonal && showBusiness && (
          <div role="tablist" aria-label="Who it's for" className="hz-reveal mb-10 inline-flex items-center rounded-lg bg-cloud p-1 lg:mb-16">
            {(["personal", "business"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={activeTab === tab}
                aria-controls="solutions-panel"
                onClick={() => chooseTab(tab)}
                className={`rounded-md px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                  activeTab === tab ? "bg-white text-carbon shadow-sm" : "text-grey-600 hover:text-carbon"
                }`}
              >
                {tab === "personal" ? "Personal" : "Business"}
              </button>
            ))}
          </div>
        )}
        {/* ============================================================== */}
        {/* PERSONAL CARD, THEN BUSINESS CARD (each shown when the page configuration has it visible) */}
        {/* ============================================================== */}

        {/* 1. PERSONAL CARD */}
        {activeTab === "personal" && (
          <div
            id="solutions-panel"
            role="tabpanel"
            onMouseEnter={() => setIsHoveredIndividual(true)}
            onMouseLeave={() => setIsHoveredIndividual(false)}
            className="hz-reveal relative my-8 lg:my-14 rounded-2xl bg-cloud p-8 sm:p-12 lg:px-14 lg:py-14 min-h-[420px] sm:min-h-[440px] lg:min-h-[460px] grid items-center overflow-visible"
          >
            {INDIVIDUAL_SLIDES.map((slide, index) => {
              const isActive = individualSlide === index;
              const isLeftImage = slide.imagePosition === "left";

              return (
                <div
                  key={index}
                  // Every slide sits in the same grid cell, so the card keeps the tallest slide's height and the page
                  // doesn't jump as the slides change; only opacity animates.
                  aria-hidden={!isActive}
                  className={`relative w-full [grid-area:1/1] grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8 transition-opacity duration-700 ease-in-out ${
                    isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  {/* SLIDE 1 (Built around your everyday life): Visual on Left, Text on Right (NO POP OUT, standard layout) */}
                  {isLeftImage ? (
                    <>
                      {/* Visual on Left - sits comfortably inside the card */}
                      <div className="relative flex justify-center lg:col-span-6 lg:justify-start">
                        <div className="relative w-full max-w-[430px] sm:max-w-[470px] drop-shadow-xl transition-transform duration-700 hover:scale-[1.02]">
                          <Image
                            src={slide.imageSrc}
                            alt={slide.imageAlt}
                            width={471}
                            height={339}
                            className="h-auto w-full object-contain"
                            priority
                          />
                        </div>
                      </div>

                      {/* Text on Right */}
                      <div className="space-y-5 lg:col-span-6 lg:pl-6">
                        <span className="inline-block text-xs sm:text-[13px] font-medium text-carbon">
                          {slide.badge}
                        </span>
                        <h2 className="text-3xl font-medium tracking-[-0.03em] text-carbon sm:text-4xl lg:text-[44px] leading-[1.12]">
                          {slide.title.map((line, i) => (
                            <React.Fragment key={i}>
                              {line}
                              {i < slide.title.length - 1 && <br />}
                            </React.Fragment>
                          ))}
                        </h2>
                        <p className="max-w-md text-sm text-grey-600 leading-relaxed">
                          {slide.description}
                        </p>
                        <div className="pt-2">
                          <Link
                            href={slide.buttonHref}
                            className="hz-press inline-flex min-h-10 items-center justify-center rounded-[10px] bg-carbon px-4 text-sm font-medium text-cloud hover:bg-graphite"
                          >
                            {slide.buttonText}
                          </Link>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* SLIDE 0 (Pay for what you need): Text on Left, DRAMATIC VERTICAL POP OUT on Right */}
                      {/* Text on Left */}
                      <div className="space-y-5 lg:col-span-7">
                        <span className="inline-block text-xs sm:text-[13px] font-medium text-carbon">
                          {slide.badge}
                        </span>
                        <h2 className="text-3xl font-medium tracking-[-0.03em] text-carbon sm:text-4xl lg:text-[44px] leading-[1.12]">
                          {slide.title.map((line, i) => (
                            <React.Fragment key={i}>
                              {line}
                              {i < slide.title.length - 1 && <br />}
                            </React.Fragment>
                          ))}
                        </h2>
                        <p className="max-w-md text-sm text-grey-600 leading-relaxed">
                          {slide.description}
                        </p>
                        <div className="pt-2">
                          <Link
                            href={slide.buttonHref}
                            className="hz-press inline-flex min-h-10 items-center justify-center rounded-[10px] bg-carbon px-4 text-sm font-medium text-cloud hover:bg-graphite"
                          >
                            {slide.buttonText}
                          </Link>
                        </div>
                      </div>

                      {/* Visual on Right: Dramatic vertical pop out extending above & below */}
                      <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
                        {/* Floating Mini Transactions Card */}
                        {slide.hasTransactionsGauge && (
                          <div className="absolute top-6 -left-8 sm:top-10 sm:-left-14 lg:top-14 lg:-left-20 z-0 hidden sm:block w-36 rounded-2xl bg-surface p-3.5 shadow-xl border border-slate-100/90">
                            <div className="mb-1.5 flex items-center justify-between text-[7px] font-bold text-slate-400 uppercase tracking-wider">
                              <span>Transactions</span>
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                            </div>
                            <div className="relative mx-auto my-1.5 h-12 w-12">
                              <svg
                                className="h-full w-full -rotate-90"
                                viewBox="0 0 36 36"
                              >
                                <circle
                                  cx="18"
                                  cy="18"
                                  r="14"
                                  fill="none"
                                  stroke="#EF4444"
                                  strokeWidth="3.5"
                                />
                                <circle
                                  cx="18"
                                  cy="18"
                                  r="14"
                                  fill="none"
                                  stroke="#22C55E"
                                  strokeWidth="3.5"
                                  strokeDasharray="80 100"
                                  strokeLinecap="round"
                                />
                              </svg>
                              <div className="absolute inset-0 flex items-center justify-center text-[9px] font-black text-slate-800">
                                92%
                              </div>
                            </div>
                            <div className="space-y-1 text-[7px] font-semibold text-slate-600">
                              <div className="flex items-center justify-between">
                                <span className="flex items-center gap-1">
                                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                  Success
                                </span>
                                <span className="font-bold text-slate-800">
                                  92%
                                </span>
                              </div>
                              <div className="flex items-center justify-between">
                                <span className="flex items-center gap-1">
                                  <span className="h-1.5 w-1.5 rounded-full bg-rose-500" />
                                  Failed
                                </span>
                                <span className="font-bold text-slate-800">
                                  8%
                                </span>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* TALL DARK CARD: Extends ~90px above and ~70px below */}
                        <div className="relative z-10 w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[410px] lg:-mt-24 lg:-mb-20 drop-shadow-[0_30px_45px_rgba(0,0,0,0.3)] transition-transform duration-700 hover:scale-[1.02]">
                          <Image
                            src={slide.imageSrc}
                            alt={slide.imageAlt}
                            width={400}
                            height={505}
                            className="h-auto w-full object-contain"
                            priority
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}

            {/* Slide Indicator Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
              {INDIVIDUAL_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndividualSlide(i)}
                  aria-label={`Go to individual slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    individualSlide === i
                      ? "w-6 bg-carbon"
                      : "w-2 bg-grey-150 hover:bg-grey-400"
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* 2. BUSINESS CARD */}
        {activeTab === "business" && (
          <div
            id="solutions-panel"
            role="tabpanel"
            onMouseEnter={() => setIsHoveredBusiness(true)}
            onMouseLeave={() => setIsHoveredBusiness(false)}
            className="hz-reveal relative my-8 lg:my-14 rounded-2xl bg-cloud p-8 sm:p-12 lg:px-14 lg:py-14 min-h-[420px] sm:min-h-[440px] lg:min-h-[460px] grid items-center overflow-visible"
          >
            {BUSINESS_SLIDES.map((slide, index) => {
              const isActive = businessSlide === index;
              const isLeftImage = slide.imagePosition === "left";

              return (
                <div
                  key={index}
                  // Every slide sits in the same grid cell, so the card keeps the tallest slide's height and the page
                  // doesn't jump as the slides change; only opacity animates.
                  aria-hidden={!isActive}
                  className={`relative w-full [grid-area:1/1] grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-8 transition-opacity duration-700 ease-in-out ${
                    isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                  }`}
                >
                  {/* SLIDE 1 (Manage your transactions): DRAMATIC POP OUT ON LEFT (extending top, bottom, and BEYOND LEFT EDGE) */}
                  {isLeftImage ? (
                    <>
                      {/* Visual on Left: Bleeds out above, below, and hangs off the LEFT edge of the grey container */}
                      <div className="relative flex justify-center lg:col-span-7 lg:justify-start">
                        <div className="relative z-10 w-full max-w-[480px] sm:max-w-[560px] lg:max-w-[640px] xl:max-w-[700px] lg:-mt-24 lg:-mb-20 lg:-ml-20 xl:-ml-28 drop-shadow-[0_30px_50px_rgba(0,0,0,0.25)] transition-transform duration-700 hover:scale-[1.02]">
                          <Image
                            src={slide.imageSrc}
                            alt={slide.imageAlt}
                            width={567}
                            height={500}
                            className="h-auto w-full object-contain"
                            priority
                          />
                        </div>
                      </div>

                      {/* Text on Right */}
                      <div className="space-y-5 lg:col-span-5 lg:pl-6">
                        <span className="inline-block text-xs sm:text-[13px] font-medium text-carbon">
                          {slide.badge}
                        </span>
                        <h2 className="text-3xl font-medium tracking-[-0.03em] text-carbon sm:text-4xl lg:text-[44px] leading-[1.12]">
                          {slide.title.map((line, i) => (
                            <React.Fragment key={i}>
                              {line}
                              {i < slide.title.length - 1 && <br />}
                            </React.Fragment>
                          ))}
                        </h2>
                        <p className="max-w-md text-sm text-grey-600 leading-relaxed">
                          {slide.description}
                        </p>
                        <div className="pt-2">
                          <Link
                            href={slide.buttonHref}
                            className="hz-press inline-flex min-h-10 items-center justify-center rounded-[10px] bg-carbon px-4 text-sm font-medium text-cloud hover:bg-graphite"
                          >
                            {slide.buttonText}
                          </Link>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* SLIDE 0 (Put your services in front): DRAMATIC POP OUT ON RIGHT (extending top, bottom, and BEYOND RIGHT EDGE) */}
                      {/* Text on Left */}
                      <div className="space-y-5 lg:col-span-5">
                        <span className="inline-block text-xs sm:text-[13px] font-medium text-carbon">
                          {slide.badge}
                        </span>
                        <h2 className="text-3xl font-medium tracking-[-0.03em] text-carbon sm:text-4xl lg:text-[44px] leading-[1.12]">
                          {slide.title.map((line, i) => (
                            <React.Fragment key={i}>
                              {line}
                              {i < slide.title.length - 1 && <br />}
                            </React.Fragment>
                          ))}
                        </h2>
                        <p className="max-w-md text-sm text-grey-600 leading-relaxed">
                          {slide.description}
                        </p>
                        <div className="pt-2">
                          <Link
                            href={slide.buttonHref}
                            className="hz-press inline-flex min-h-10 items-center justify-center rounded-[10px] bg-carbon px-4 text-sm font-medium text-cloud hover:bg-graphite"
                          >
                            {slide.buttonText}
                          </Link>
                        </div>
                      </div>

                      {/* Visual on Right: Bleeds out above, below, and hangs off the RIGHT edge of the grey container */}
                      <div className="relative flex justify-center lg:col-span-7 lg:justify-end">
                        <div className="relative z-10 w-full max-w-[460px] sm:max-w-[530px] lg:max-w-[600px] xl:max-w-[650px] lg:-mt-24 lg:-mb-20 lg:-mr-20 xl:-mr-28 drop-shadow-[0_30px_50px_rgba(0,0,0,0.25)] transition-transform duration-700 hover:scale-[1.02]">
                          <Image
                            src={slide.imageSrc}
                            alt={slide.imageAlt}
                            width={567}
                            height={500}
                            className="h-auto w-full object-contain"
                            priority
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })}

            {/* Slide Indicator Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
              {BUSINESS_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setBusinessSlide(i)}
                  aria-label={`Go to business slide ${i + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    businessSlide === i
                      ? "w-6 bg-carbon"
                      : "w-2 bg-grey-150 hover:bg-grey-400"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { useDigitalServiceCategories } from '@/lib/queries/useDigitalServices';
import { Skeleton } from '@/components/ui/Skeleton';
import { servicesForCategory } from '@/lib/digitalServices/categoryServices';
import { pickFeatured, useMarketplacePageConfiguration } from '@/lib/queries/useMarketplace';

// Custom precision SVG icons matching the exact iconography in the screenshot
const CategoryIconMap: Record<string, React.ReactNode> = {
  airtime: (
    <svg
      viewBox="0 0 44 44"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Phone container */}
      <rect x="15" y="10" width="14" height="24" rx="4" />
      <line x1="20.5" y1="13.5" x2="23.5" y2="13.5" strokeWidth="2.2" />
      {/* Encircling rotation arrow matching the uploaded zoom-in */}
      <path d="M 15 20 C 11.5 19.5 11 24.5 14.5 25 L 24 25" />
      <path d="M 21.5 22.5 L 24.5 25 L 21.5 27.5" />
      <path d="M 29 25 C 33 24.5 33.5 19.5 29 20" />
    </svg>
  ),
  data: (
    <svg
      viewBox="0 0 44 44"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Phone container */}
      <rect x="15" y="10" width="14" height="24" rx="4" />
      <line x1="20.5" y1="13.5" x2="23.5" y2="13.5" strokeWidth="2.2" />
      {/* Expanding broadcast signal arcs */}
      <path d="M 11 17 C 8 20 8 24 11 27" />
      <path d="M 7.5 14 C 4 18.5 4 25.5 7.5 30" />
      <path d="M 33 17 C 36 20 36 24 33 27" />
      <path d="M 36.5 14 C 40 18.5 40 25.5 36.5 30" />
    </svg>
  ),
  electricity: (
    <svg
      viewBox="0 0 44 44"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Lightbulb outline */}
      <path d="M 16 19 C 16 15.686 18.686 13 22 13 C 25.314 13 28 15.686 28 19 C 28 21.5 26.5 23.5 24.5 24.5 L 24.5 27.5 H 19.5 L 19.5 24.5 C 17.5 23.5 16 21.5 16 19 Z" />
      <line x1="20" y1="30.5" x2="24" y2="30.5" strokeWidth="2.4" />
      {/* Glowing rays */}
      <line x1="22" y1="8" x2="22" y2="10" strokeWidth="2.4" />
      <line x1="13" y1="11" x2="14.5" y2="12.5" strokeWidth="2.4" />
      <line x1="31" y1="11" x2="29.5" y2="12.5" strokeWidth="2.4" />
    </svg>
  ),
  tv: (
    <svg
      viewBox="0 0 44 44"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* TV Screen */}
      <rect x="10" y="15" width="24" height="19" rx="3.5" />
      <circle cx="28.5" cy="20.5" r="1.5" fill="currentColor" />
      <circle cx="28.5" cy="25.5" r="1.5" fill="currentColor" />
      <line x1="25.5" y1="16" x2="25.5" y2="33" strokeWidth="1.8" />
      {/* V-shaped dual antennas */}
      <line x1="16" y1="9" x2="21" y2="15" strokeWidth="2.4" />
      <line x1="28" y1="9" x2="23" y2="15" strokeWidth="2.4" />
    </svg>
  ),
  betting: (
    <svg
      viewBox="0 0 44 44"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Playing Cards */}
      <rect x="11" y="13" width="14" height="20" rx="3" transform="rotate(-10 11 13)" />
      <rect x="19" y="13" width="14" height="20" rx="3" />
      <circle cx="26" cy="19" r="1.5" fill="currentColor" />
      <circle cx="26" cy="27" r="1.5" fill="currentColor" />
      <circle cx="23" cy="23" r="1.5" fill="currentColor" />
    </svg>
  ),
  education: (
    <svg
      viewBox="0 0 44 44"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Mortarboard Graduation Cap */}
      <path d="M 22 12 L 8 18 L 22 24 L 36 18 L 22 12 Z" />
      <path d="M 13 20.5 V 26.5 C 13 26.5 16 30 22 30 C 28 30 31 26.5 31 26.5 V 20.5" />
      <path d="M 33 19.5 V 29.5" strokeWidth="2" />
      <circle cx="33" cy="30.5" r="1.5" fill="currentColor" />
    </svg>
  ),
  'government-services': (
    <svg
      viewBox="0 0 44 44"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Municipal / Civic Office Building */}
      <rect x="11" y="17" width="10" height="16" rx="1.5" />
      <rect x="23" y="12" width="11" height="21" rx="1.5" />
      <rect x="14" y="20" width="2" height="3" fill="currentColor" />
      <rect x="14" y="26" width="2" height="3" fill="currentColor" />
      <rect x="27" y="16" width="3" height="3" fill="currentColor" />
      <rect x="27" y="22" width="3" height="3" fill="currentColor" />
      <line x1="8" y1="33" x2="36" y2="33" strokeWidth="2.4" />
    </svg>
  ),
  shopping: (
    <svg
      viewBox="0 0 44 44"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Shopping Bag */}
      <path d="M 12 16 H 32 L 30 33 H 14 L 12 16 Z" />
      <path d="M 17 16 V 12 C 17 9.5 19 7.5 22 7.5 C 25 7.5 27 9.5 27 12 V 16" />
      <circle cx="22" cy="23" r="2" fill="currentColor" />
    </svg>
  ),
  embassies: (
    <svg
      viewBox="0 0 44 44"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Classical Embassy Building with Pillars */}
      <path d="M 8 16 L 22 10 L 36 16 H 8 Z" />
      <line x1="12" y1="18" x2="12" y2="28" strokeWidth="2.4" />
      <line x1="18.5" y1="18" x2="18.5" y2="28" strokeWidth="2.4" />
      <line x1="25.5" y1="18" x2="25.5" y2="28" strokeWidth="2.4" />
      <line x1="32" y1="18" x2="32" y2="28" strokeWidth="2.4" />
      <line x1="8" y1="29" x2="36" y2="29" strokeWidth="2.4" />
      <line x1="6" y1="32" x2="38" y2="32" strokeWidth="2.4" />
    </svg>
  ),
  'transport-travel': (
    <svg
      viewBox="0 0 44 44"
      className="h-7 w-7"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* Circular Looping Pathway */}
      <path d="M 22 12 C 27.5 12 32 16.5 32 22 C 32 27.5 27.5 32 22 32 C 17 32 13 28.5 12 24" />
      <path d="M 16 11.5 L 22 12 L 19 17" strokeWidth="2.4" />
      <circle cx="22" cy="22" r="3" fill="currentColor" />
    </svg>
  ),
};

/** The photo on the right of the categories (final design). */
const PROMO_IMAGE = '/images/pink_blazer_phone.jpg';

export default function PopularCategories() {
  const {
    data: serviceCategories,
    isError: hasCategoryRequestError,
    isLoading: categoriesLoading,
  } = useDigitalServiceCategories();
  const { data: config, isPending: configLoading } = useMarketplacePageConfiguration();
  // The admin's featured services (page configuration), matched by featureId (e.g. AIRTIME, CABLE_TV), slug or category.
  const featured = config?.featuredServices ?? [];
  const isLoading = categoriesLoading || configLoading;
  const services = isLoading
    ? []
    : pickFeatured(serviceCategories?.flatMap(servicesForCategory) ?? [], featured, (s) => [s.featureId, s.slug, s.category]);

  // Featured services were picked but none of them can be shown: leave the section out.
  if (!isLoading && !hasCategoryRequestError && featured.length && !services.length) return null;

  return (
    <section id="popular-categories" className="scroll-mt-4 bg-carbon text-cloud">
      <div className="mx-auto max-w-7xl px-4 pt-6 pb-20 sm:px-8 sm:pb-28 lg:px-14">
        <h2 className="hz-reveal mb-5 text-lg font-semibold tracking-[-0.01em] sm:text-xl">Popular Categories</h2>

        <div className="hz-reveal grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Services from GET /digital-services/categories, five to a row */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:col-span-9" aria-live="polite">
            {isLoading &&
              Array.from({ length: 10 }, (_, index) => (
                <Skeleton key={index} tone="dark" className="min-h-[164px] rounded-xl" />
              ))}
            {hasCategoryRequestError && (
              <p className="col-span-full rounded-xl border border-dashed border-grey-800 p-8 text-center text-sm text-silver">
                Available services are temporarily unavailable.
              </p>
            )}
            {services.map((service) => {
              const icon = CategoryIconMap[service.visualSlug] || CategoryIconMap.airtime;
              return (
                <Link
                  key={service.slug}
                  href={`/categories/${service.slug}`}
                  className="hz-lift group flex min-h-[164px] flex-col overflow-hidden rounded-xl bg-white text-carbon"
                >
                  <span className="flex flex-1 items-center justify-center text-grey-600 transition-colors group-hover:text-carbon [&>svg]:h-10 [&>svg]:w-10">
                    {icon}
                  </span>
                  <span className="flex min-h-12 items-center justify-center border-t border-grey-100 px-2 py-2.5 text-center text-[13px] leading-tight font-medium">
                    {service.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Photo with a paid receipt over it */}
          <Link
            href="/categories/airtime"
            aria-label="Buy airtime"
            className="hz-lift-dark group relative min-h-[340px] overflow-hidden rounded-2xl border border-graphite bg-graphite lg:col-span-3"
          >
            <Image
              src={PROMO_IMAGE}
              alt="A customer paying for airtime on her phone"
              fill
              sizes="(min-width: 1024px) 300px, 100vw"
              className="object-cover object-[58%_30%] transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span aria-hidden="true" className="absolute inset-0 bg-linear-to-b from-carbon/0 from-50% to-carbon/70" />
            <span className="hz-card absolute right-3 bottom-3 left-3 flex flex-col gap-2 rounded-xl bg-graphite/85 p-3.5 text-cloud backdrop-blur-md">
              <span className="flex items-center justify-between">
                <span className="text-xs font-medium text-silver">Airtime · MTN</span>
                <span className="inline-flex items-center gap-1 rounded-md bg-cloud px-2 py-0.5 text-[11px] font-medium text-carbon">
                  <Check className="h-3 w-3" strokeWidth={3} aria-hidden="true" />
                  Paid
                </span>
              </span>
              <span className="text-2xl font-semibold tracking-[-0.02em]">
                ₦2,000<span className="text-sm text-grey-400">.00</span>
              </span>
              <span className="flex justify-between text-[11px] text-grey-400">
                <span>0803 ••• 4512</span>
                <span>Today, 09:41</span>
              </span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

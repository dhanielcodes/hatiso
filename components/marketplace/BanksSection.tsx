"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import BankLogo from "@/components/banks/BankLogo";
import BankOpenDialog from "@/components/banks/BankOpenDialog";
import { useBanks } from "@/lib/queries/useBanks";
import { pickFeatured, useMarketplacePageConfiguration } from "@/lib/queries/useMarketplace";
import type { Bank } from "@/lib/api/banks";

/** How many banks the home section shows before "See all Banks" when the admin hasn't picked featured banks. */
const HOME_BANK_LIMIT = 12;

export default function BanksSection() {
  const [selectedBank, setSelectedBank] = useState<Bank | null>(null);
  const { data: allBanks = [], isLoading: banksLoading, isError, refetch } = useBanks();
  const { data: config, isPending: configLoading } = useMarketplacePageConfiguration();
  // The admin's featured banks (page configuration), in their order; otherwise the first HOME_BANK_LIMIT banks.
  const featured = config?.featuredBanks ?? [];
  const banks = featured.length
    ? pickFeatured(allBanks, featured, (bank) => [String(bank.id)])
    : allBanks.slice(0, HOME_BANK_LIMIT);
  const isLoading = banksLoading || configLoading;

  // Featured banks were picked but none of them can be shown: leave the section out.
  if (!isLoading && !isError && featured.length && !banks.length) return null;

  return (
    <section id="banks-section" className="bg-cloud text-carbon">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-8 sm:py-28 lg:px-14">
        <div className="hz-reveal mb-10 flex flex-wrap items-end justify-between gap-6 sm:mb-14">
          <div className="flex max-w-[560px] flex-col gap-3">
            <p className="hz-eyebrow text-[11px] text-grey-600">Banks</p>
            <h2 className="text-[clamp(28px,3.4vw,44px)] leading-[1.1] font-semibold tracking-[-0.03em] text-balance">
              Bank the way you already do, just in one place
            </h2>
          </div>
          <Link
            href="/banks"
            className="hz-press inline-flex min-h-10 items-center gap-2 rounded-[10px] bg-carbon px-4 text-sm font-medium text-cloud hover:bg-graphite"
          >
            See all Banks
            <ArrowRight className="hz-arrow h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Bank tiles from GET /banks. A bank's own colour stays inside its tile. */}
        {isError ? (
          <div className="rounded-xl border border-dashed border-grey-150 p-10 text-center text-sm text-grey-600">
            We couldn&apos;t load the banks.
            <button type="button" onClick={() => refetch()} className="ml-2 font-semibold text-carbon underline">
              Try again
            </button>
          </div>
        ) : !isLoading && banks.length === 0 ? (
          <p className="text-center text-sm text-grey-600">No banks are available right now.</p>
        ) : (
          <div aria-busy={isLoading} className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {isLoading &&
              Array.from({ length: 6 }, (_, i) => <div key={i} className="h-[150px] animate-pulse rounded-xl bg-white" />)}
            {!isLoading &&
              banks.map((bank) => (
                <button
                  key={bank.id}
                  onClick={() => setSelectedBank(bank)}
                  type="button"
                  aria-label={`Open ${bank.name}`}
                  className="hz-reveal hz-lift group relative flex h-[150px] flex-col items-center justify-center gap-4 rounded-xl border border-white bg-white px-3 pt-6 pb-4 text-center hover:border-grey-100"
                >
                  <ArrowUpRight
                    className="hz-arrow absolute top-3 right-3 h-4 w-4 text-grey-600 group-hover:text-carbon"
                    aria-hidden="true"
                  />
                  <span className="flex h-12 w-full items-center justify-center">
                    <BankLogo
                      bank={bank}
                      className={bank.logoUrl ? "h-full max-w-[88px]" : "h-12 w-12"}
                      textClassName="text-sm"
                    />
                  </span>
                  <span className="w-full truncate text-sm font-medium">{bank.name}</span>
                </button>
              ))}
          </div>
        )}
      </div>

      {selectedBank && <BankOpenDialog bank={selectedBank} onClose={() => setSelectedBank(null)} />}
    </section>
  );
}

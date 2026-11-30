import React from 'react';
import Navbar from '@/components/marketplace/Navbar';
import HeroSection from '@/components/marketplace/HeroSection';
import PopularCategories from '@/components/marketplace/PopularCategories';
import BanksSection from '@/components/marketplace/BanksSection';
import SolutionsSection from '@/components/marketplace/SolutionsSection';
import CtaBanner from '@/components/marketplace/CtaBanner';
import Footer from '@/components/marketplace/Footer';
import PageSection from '@/components/marketplace/PageSection';
import HomePageLoader from '@/components/marketplace/HomePageLoader';

export const metadata = {
  title: 'QAPP by Hatiso - One platform. Every service you need.',
  description:
    'Discover digital services from trusted providers, manage your banking, and get things done. All from one place.',
};

export default function MarketplacePage() {
  return (
    <div className="min-h-screen bg-carbon text-cloud flex flex-col justify-between selection:bg-silver selection:text-carbon">
      {/* Covers the page until the page configuration loads, so sections don't pop in or out */}
      <HomePageLoader />

      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Area. Sections other than the hero show only when GET /api/public/marketplace/page-configuration has them visible (SolutionsSection handles AUDIENCE and BUSINESS itself). */}
      <main className="flex-1">
        {/* Hero: rotating headline with the services and banking tiles */}
        <HeroSection />

        {/* Popular Categories grid and the paid-receipt photo card */}
        <PageSection id="FEATURED_DIGITAL_SERVICES">
          <PopularCategories />
        </PageSection>

        {/* Banks Section: Bank the way you already do */}
        <PageSection id="FEATURED_BANKS">
          <BanksSection />
        </PageSection>

        {/* Personal | Business solutions (AUDIENCE and BUSINESS are handled inside) */}
        <SolutionsSection />

        {/* Ready to Get Started CTA Banner */}
        <PageSection id="CTA">
          <CtaBanner />
        </PageSection>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

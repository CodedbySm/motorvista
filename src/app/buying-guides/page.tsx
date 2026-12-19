import React from "react";
import type { Metadata } from "next";
import { BUYING_GUIDES } from "@/data/guides";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArticleCard } from "@/components/ArticleCard";
import { BannerAd } from "@/components/ads/BannerAd";
import { NativeBannerAd } from "@/components/ads/NativeBannerAd";
import { SidebarAd } from "@/components/ads/SidebarAd";

export const metadata: Metadata = {
  title: "Automotive Buying Guides for India — Cars, Bikes, EVs, Insurance & Loans",
  description:
    "16 practical Indian vehicle buying guides covering first cars, bikes, Petrol vs Diesel vs EV vs Hybrid, mileage calculation, insurance, financing, and RTO registration.",
  alternates: { canonical: "/buying-guides" },
};

export default function BuyingGuidesIndexPage() {
  const firstHalf = BUYING_GUIDES.slice(0, 6);
  const secondHalf = BUYING_GUIDES.slice(6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-8">
      <Breadcrumbs items={[{ label: "Buying Guides" }]} />
      <BannerAd
        desktopPlacementId="mv-guides-top-728x90"
        mobilePlacementId="mv-guides-top-320x50"
      />

      <header className="waterglass-panel rounded-3xl p-6 sm:p-8 space-y-2">
        <p className="text-xs font-semibold tracking-wider text-[#38CDBB] uppercase">
          16 Comprehensive Research Guides
        </p>
        <h1 className="font-display text-3xl font-bold text-[#F4FAFF] sm:text-4xl">
          MotorVista Buying Guides
        </h1>
        <p className="max-w-3xl text-sm text-[#A5B8C8]">
          Clear, source-backed guidance designed for Indian vehicle buyers — from
          choosing your first car or commuter motorcycle to comparing EVs, hybrids,
          insurance, financing, and ownership costs.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-9 space-y-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {firstHalf.map((guide) => (
              <ArticleCard
                key={guide.slug}
                href={`/buying-guides/${guide.slug}`}
                title={guide.title}
                summary={guide.summary}
                badge={guide.category}
                publishedDate={guide.publishedDate}
                lastUpdated={guide.lastUpdated}
                image={guide.image}
              />
            ))}
          </div>

          <NativeBannerAd placementId="mv-guides-native-inline" />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {secondHalf.map((guide) => (
              <ArticleCard
                key={guide.slug}
                href={`/buying-guides/${guide.slug}`}
                title={guide.title}
                summary={guide.summary}
                badge={guide.category}
                publishedDate={guide.publishedDate}
                lastUpdated={guide.lastUpdated}
              />
            ))}
          </div>
        </div>

        <aside className="lg:col-span-3">
          <div className="sticky top-24">
            <SidebarAd
              primaryPlacementId="mv-guides-sidebar-300x250"
              secondaryPlacementId="mv-guides-sidebar-160x600"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

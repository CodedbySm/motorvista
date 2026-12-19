import React from "react";
import type { Metadata } from "next";
import { AUTO_TECH_TOPICS } from "@/data/technology";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArticleCard } from "@/components/ArticleCard";
import { BannerAd } from "@/components/ads/BannerAd";
import { NativeBannerAd } from "@/components/ads/NativeBannerAd";
import { SidebarAd } from "@/components/ads/SidebarAd";

export const metadata: Metadata = {
  title: "Automotive Technology & Engineering Explained Simply",
  description:
    "Plain-English explanations and diagrams covering ICE engines, electric motors, hybrid systems, turbochargers, ABS, EBD, airbags, ADAS, EV charging, and Bharat NCAP safety.",
  alternates: { canonical: "/auto-technology" },
};

export default function AutoTechnologyIndexPage() {
  const firstGroup = AUTO_TECH_TOPICS.slice(0, 6);
  const secondGroup = AUTO_TECH_TOPICS.slice(6);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-8">
      <Breadcrumbs items={[{ label: "Auto Technology" }]} />
      <BannerAd
        desktopPlacementId="mv-editorial-top-468x60"
        mobilePlacementId="mv-editorial-top-320x50"
      />

      <header className="waterglass-panel rounded-3xl p-6 sm:p-8 space-y-2">
        <p className="text-xs font-semibold tracking-wider text-[#67DCEB] uppercase">
          16 Technical Explainers &amp; Diagrams
        </p>
        <h1 className="font-display text-3xl font-bold text-[#F4FAFF] sm:text-4xl">
          Automotive Technology &amp; Education
        </h1>
        <p className="max-w-3xl text-sm text-[#A5B8C8]">
          Understand how engines, batteries, transmissions, active safety systems,
          and crash-test ratings work in plain language before evaluating spec
          sheets.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-9 space-y-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {firstGroup.map((t) => (
              <ArticleCard
                key={t.slug}
                href={`/auto-technology/${t.slug}`}
                title={t.title}
                summary={t.summary}
                badge={t.domain}
                publishedDate={t.publishedDate}
                lastUpdated={t.lastUpdated}
              />
            ))}
          </div>

          <NativeBannerAd placementId="mv-editorial-native-inline" />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {secondGroup.map((t) => (
              <ArticleCard
                key={t.slug}
                href={`/auto-technology/${t.slug}`}
                title={t.title}
                summary={t.summary}
                badge={t.domain}
                publishedDate={t.publishedDate}
                lastUpdated={t.lastUpdated}
              />
            ))}
          </div>
        </div>

        <aside className="lg:col-span-3">
          <div className="sticky top-24">
            <SidebarAd
              primaryPlacementId="mv-editorial-sidebar-300x250"
              secondaryPlacementId="mv-editorial-sidebar-160x300"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

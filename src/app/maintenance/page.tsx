import React from "react";
import type { Metadata } from "next";
import { MAINTENANCE_TOPICS } from "@/data/maintenance";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArticleCard } from "@/components/ArticleCard";
import { BannerAd } from "@/components/ads/BannerAd";
import { SidebarAd } from "@/components/ads/SidebarAd";

export const metadata: Metadata = {
  title: "Maintenance & Ownership Hub — Servicing, Oil, Tyres, Brakes & EV Care",
  description:
    "Safety-first Indian vehicle maintenance guides covering scheduled servicing, engine oil, tyres, brakes, 12V & EV batteries, warning lights, and used vehicle inspection.",
  alternates: { canonical: "/maintenance" },
};

export default function MaintenanceIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-8">
      <Breadcrumbs items={[{ label: "Maintenance & Ownership" }]} />
      <BannerAd
        desktopPlacementId="mv-editorial-top-468x60"
        mobilePlacementId="mv-editorial-top-320x50"
      />

      <header className="waterglass-panel rounded-3xl p-6 sm:p-8 space-y-2">
        <p className="text-xs font-semibold tracking-wider text-[#38CDBB] uppercase">
          11 Safety-First Ownership Guides
        </p>
        <h1 className="font-display text-3xl font-bold text-[#F4FAFF] sm:text-4xl">
          Maintenance &amp; Ownership Hub
        </h1>
        <p className="max-w-3xl text-sm text-[#A5B8C8]">
          Understand service intervals, warning lights, tyre &amp; brake care,
          EV battery longevity, and safe pre-trip inspections—paired with clear
          safety precautions.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {MAINTENANCE_TOPICS.map((m) => (
            <ArticleCard
              key={m.slug}
              href={`/maintenance/${m.slug}`}
              title={m.title}
              summary={m.summary}
              badge={m.appliesTo}
              publishedDate={m.publishedDate}
              lastUpdated={m.lastUpdated}
            />
          ))}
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

import React from "react";
import type { Metadata } from "next";
import { UPDATE_ARTICLES } from "@/data/articles";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ArticleCard } from "@/components/ArticleCard";
import { BannerAd } from "@/components/ads/BannerAd";
import { SidebarAd } from "@/components/ads/SidebarAd";

export const metadata: Metadata = {
  title: "Latest Automobile Updates — Launches, EV, Safety & Industry Reports",
  description:
    "Factual, dated reports on Indian automobile launches, Bharat NCAP safety developments, EV battery updates, and industry announcements.",
  alternates: { canonical: "/updates" },
};

export default function UpdatesIndexPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-8">
      <Breadcrumbs items={[{ label: "Automobile Updates" }]} />
      <BannerAd
        desktopPlacementId="mv-editorial-top-468x60"
        mobilePlacementId="mv-editorial-top-320x50"
      />

      <header className="waterglass-panel rounded-3xl p-6 sm:p-8 space-y-2">
        <p className="text-xs font-semibold tracking-wider text-[#67DCEB] uppercase">
          Factual Reporting · Verified Event &amp; Publication Dates
        </p>
        <h1 className="font-display text-3xl font-bold text-[#F4FAFF] sm:text-4xl">
          Automobile Updates &amp; Industry Information
        </h1>
        <p className="max-w-3xl text-sm text-[#A5B8C8]">
          Each report clearly displays the underlying event date, publication
          date, primary source, and separates factual reporting from MotorVista
          editorial context.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {UPDATE_ARTICLES.map((item) => (
            <ArticleCard
              key={item.slug}
              href={`/updates/${item.slug}`}
              title={item.headline}
              summary={item.summary}
              badge={item.category}
              publishedDate={item.publishedDate}
              lastUpdated={item.lastUpdated}
              image={item.image}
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

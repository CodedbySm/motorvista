import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ComparisonTool } from "@/components/ComparisonTool";
import { BannerAd } from "@/components/ads/BannerAd";
import { SidebarAd } from "@/components/ads/SidebarAd";

export const metadata: Metadata = {
  title: "Vehicle Comparison Tool — Compare Cars, Bikes, Scooters & EVs",
  description:
    "Side-by-side specification, safety, mileage/range, and reference price comparison for 2 or 3 compatible Indian vehicles.",
  alternates: { canonical: "/compare" },
};

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      <Breadcrumbs items={[{ label: "Vehicle Comparison Tool" }]} />
      <BannerAd
        desktopPlacementId="mv-compare-top-728x90"
        mobilePlacementId="mv-compare-top-320x50"
      />
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-[#F4FAFF] sm:text-4xl">
          Vehicle Comparison Tool
        </h1>
        <p className="max-w-2xl text-sm text-[#A5B8C8]">
          Compare two or three compatible vehicles across specifications, claimed
          efficiency, safety systems, warranties, and reference INR pricing.
        </p>
      </header>
      <Suspense
        fallback={
          <div className="waterglass-deep rounded-2xl p-8 text-sm text-[#A5B8C8]">
            Loading comparison workspace...
          </div>
        }
      >
        <ComparisonTool />
      </Suspense>

      <div className="flex justify-center pt-2">
        <SidebarAd primaryPlacementId="mv-compare-sidebar-300x250" />
      </div>
    </div>
  );
}

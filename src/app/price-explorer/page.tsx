import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PriceAndCostClient } from "@/components/PriceAndCostClient";
import { BannerAd } from "@/components/ads/BannerAd";

export const metadata: Metadata = {
  title: "Indian Price Explorer & Ownership Cost Calculator",
  description:
    "Explore variant-wise reference ex-showroom prices, estimated state RTO on-road breakdowns, and calculate 1–15 year petrol, diesel, hybrid, or EV ownership costs.",
  alternates: { canonical: "/price-explorer" },
};

export default function PriceExplorerPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-8">
      <Breadcrumbs items={[{ label: "Price Explorer & Cost Calculator" }]} />
      <BannerAd
        desktopPlacementId="mv-guides-top-728x90"
        mobilePlacementId="mv-guides-top-320x50"
      />
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-[#F4FAFF] sm:text-4xl">
          Price Explorer &amp; Ownership Cost Calculator
        </h1>
        <p className="max-w-3xl text-sm text-[#A5B8C8]">
          Compare manufacturer reference ex-showroom prices against indicative
          state RTO &amp; insurance estimates, then model multi-year running
          expenses for both ICE/hybrid and electric vehicles.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="waterglass-deep rounded-2xl p-8 text-sm text-[#A5B8C8]">
            Loading Price Explorer &amp; Calculator...
          </div>
        }
      >
        <PriceAndCostClient />
      </Suspense>
    </div>
  );
}

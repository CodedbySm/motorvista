import React from "react";
import type { Metadata } from "next";
import { ALL_VEHICLES } from "@/data/vehicles";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VehicleFinder } from "@/components/VehicleFinder";
import { BannerAd } from "@/components/ads/BannerAd";

export const metadata: Metadata = {
  title: "Vehicle Finder — Filter Cars, Bikes, Scooters & EVs by Specs",
  description:
    "Filter Indian cars, motorcycles, scooters, electric vehicles, and hybrids by budget, brand, fuel type, transmission, seating, and efficiency.",
  alternates: { canonical: "/finder" },
};

export default function FinderPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      <Breadcrumbs items={[{ label: "Vehicle Finder" }]} />
      <BannerAd
        desktopPlacementId="mv-category-top-728x90"
        mobilePlacementId="mv-category-top-320x50"
      />
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-[#F4FAFF] sm:text-4xl">
          Vehicle Finder
        </h1>
        <p className="max-w-2xl text-sm text-[#A5B8C8]">
          Narrow down verified vehicles across every category by Indian budget,
          brand, fuel or electric powertrain, gearbox, seating, and claimed range
          or mileage.
        </p>
      </header>
      <VehicleFinder initialVehicles={ALL_VEHICLES} />
    </div>
  );
}

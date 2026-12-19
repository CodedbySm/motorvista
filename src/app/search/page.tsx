import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SearchResultsClient } from "@/components/SearchResultsClient";

export const metadata: Metadata = {
  title: "Search MotorVista — Vehicles, Specs, Guides & Technology",
  description:
    "Search across cars, bikes, scooters, electric vehicles, hybrids, accessories, buying guides, auto technology, and maintenance topics.",
  alternates: { canonical: "/search" },
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-6">
      <Breadcrumbs items={[{ label: "Search" }]} />
      <header className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-[#F4FAFF] sm:text-4xl">
          Search MotorVista
        </h1>
        <p className="text-sm text-[#A5B8C8]">
          Search vehicle names, brands, specifications, categories, buying
          guides, auto technology explainers, and maintenance topics.
        </p>
      </header>
      <Suspense
        fallback={
          <div className="waterglass-deep rounded-2xl p-8 text-sm text-[#A5B8C8]">
            Loading search index...
          </div>
        }
      >
        <SearchResultsClient />
      </Suspense>
    </div>
  );
}

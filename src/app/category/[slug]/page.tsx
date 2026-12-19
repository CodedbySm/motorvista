import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { CheckCircle2, ShieldCheck } from "lucide-react";
import { CATEGORIES } from "@/data/categories";
import { getVehiclesByCategory } from "@/data/vehicles";
import { ACCESSORIES } from "@/data/accessories";
import { siteConfig } from "@/config/site";
import { safeJsonLd } from "@/lib/security";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BannerAd } from "@/components/ads/BannerAd";
import { NativeBannerAd } from "@/components/ads/NativeBannerAd";
import { SidebarAd } from "@/components/ads/SidebarAd";
import { VehicleFinder } from "@/components/VehicleFinder";
import { SpecificationTable } from "@/components/SpecificationTable";

const CATEGORY_MAP: Record<
  string,
  { title: string; description: string; image: string; groupLabel: string }
> = {
  ...Object.fromEntries(
    CATEGORIES.filter((c) => c.slug !== "auto-technology").map((c) => [
      c.slug,
      {
        title: c.title,
        description: c.description,
        image: c.image,
        groupLabel: c.groupLabel,
      },
    ])
  ),
  "electric-vehicles": {
    title: "All Electric Vehicles (EV Cars, Bikes & Scooters)",
    description:
      "Compare Indian battery-electric cars, electric motorcycles, and electric scooters by kWh capacity, claimed MIDC/IDC range, CCS2/AC charging time, and battery warranty.",
    image: "/images/cat-ev.jpg",
    groupLabel: "Electric Mobility",
  },
};

export function generateStaticParams() {
  return Object.keys(CATEGORY_MAP).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const info = CATEGORY_MAP[slug];
  if (!info) return {};

  return {
    title: `${info.title} in India — Specs, Prices & Comparisons`,
    description: info.description,
    alternates: { canonical: `/category/${slug}` },
    openGraph: {
      title: `${info.title} | ${siteConfig.name}`,
      description: info.description,
      url: `/category/${slug}`,
      images: [info.image],
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const info = CATEGORY_MAP[slug];
  if (!info) notFound();

  const vehicles = slug === "accessories" ? [] : getVehiclesByCategory(slug);

  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: info.title,
    description: info.description,
    url: `${siteConfig.url.replace(/\/$/, "")}/category/${slug}`,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(collectionJsonLd) }}
      />

      <Breadcrumbs items={[{ label: info.title }]} />

      {/* Category Top Ad Placement */}
      <BannerAd
        desktopPlacementId="mv-category-top-728x90"
        mobilePlacementId="mv-category-top-320x50"
      />

      {/* Category Header */}
      <header className="waterglass-panel overflow-hidden rounded-3xl">
        <div className="grid items-center gap-6 lg:grid-cols-12">
          <div className="space-y-3 p-6 sm:p-8 lg:col-span-7">
            <span className="inline-block rounded-full border border-[#67DCEB]/40 bg-[#67DCEB]/15 px-3 py-0.5 text-xs font-semibold text-[#67DCEB]">
              {info.groupLabel}
            </span>
            <h1 className="font-display text-3xl font-bold text-[#F4FAFF] sm:text-4xl">
              {info.title}
            </h1>
            <p className="text-sm leading-relaxed text-[#A5B8C8] sm:text-base">
              {info.description}
            </p>
          </div>
          <div className="relative h-52 w-full bg-[#0C1C2A] lg:col-span-5 lg:h-64">
            <Image
              src={info.image}
              alt={info.title}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </header>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-9 space-y-8">
          {slug === "accessories" ? (
            <div className="space-y-8">
              {ACCESSORIES.map((acc, idx) => (
                <React.Fragment key={acc.id}>
                  <article className="waterglass-panel rounded-3xl p-6 space-y-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <span className="text-xs font-semibold text-[#38CDBB] uppercase">
                          {acc.category} · {acc.compatibility}
                        </span>
                        <h2 className="font-display mt-1 text-2xl font-bold text-[#F4FAFF]">
                          {acc.name}
                        </h2>
                      </div>
                      <span className="rounded-xl border border-[#67DCEB]/35 bg-[#67DCEB]/10 px-3 py-1.5 text-xs font-semibold text-[#67DCEB]">
                        {acc.referencePriceINR}
                      </span>
                    </div>

                    <p className="text-sm leading-relaxed text-[#A5B8C8]">
                      {acc.overview}
                    </p>

                    <SpecificationTable
                      title="Technical & Compliance Reference"
                      rows={acc.keySpecifications}
                    />

                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="waterglass-deep rounded-2xl p-4 space-y-2">
                        <h3 className="flex items-center gap-1.5 text-xs font-bold text-[#67DCEB] uppercase">
                          <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                          Safety &amp; Regulatory Note
                        </h3>
                        <p className="text-xs leading-relaxed text-[#A5B8C8]">
                          {acc.safetyAndComplianceNote}
                        </p>
                      </div>
                      <div className="waterglass-deep rounded-2xl p-4 space-y-2">
                        <h3 className="text-xs font-bold text-[#38CDBB] uppercase">
                          Buyer Checklist
                        </h3>
                        <ul className="space-y-1.5 text-xs text-[#F4FAFF]/90">
                          {acc.buyingChecklist.map((item) => (
                            <li key={item} className="flex items-start gap-1.5">
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#38CDBB]"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </article>
                  {idx === 1 ? (
                    <NativeBannerAd placementId="mv-category-native-grid" />
                  ) : null}
                </React.Fragment>
              ))}
            </div>
          ) : (
            <>
              <VehicleFinder
                initialVehicles={vehicles}
                lockCategory={slug !== "electric-vehicles"}
              />
              <NativeBannerAd placementId="mv-category-native-grid" />
            </>
          )}
        </div>

        <aside className="lg:col-span-3 space-y-6">
          <div className="sticky top-24">
            <SidebarAd
              primaryPlacementId="mv-category-sidebar-300x250"
              secondaryPlacementId="mv-category-sidebar-160x600"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  BatteryCharging,
  BookOpen,
  Calculator,
  Compass,
  Cpu,
  GitCompareArrows,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { Hero } from "@/components/Hero";
import { BannerAd } from "@/components/ads/BannerAd";
import { NativeBannerAd } from "@/components/ads/NativeBannerAd";
import { AdSlot } from "@/components/ads/AdSlot";
import { VehicleCard } from "@/components/VehicleCard";
import { ArticleCard } from "@/components/ArticleCard";
import { CATEGORIES } from "@/data/categories";
import { getTrendingVehicles } from "@/data/vehicles";
import { ELECTRIC_VEHICLES } from "@/data/electricVehicles";
import { POPULAR_COMPARISONS, UPDATE_ARTICLES } from "@/data/articles";
import { BUYING_GUIDES } from "@/data/guides";
import { AUTO_TECH_TOPICS } from "@/data/technology";
import { MAINTENANCE_TOPICS } from "@/data/maintenance";

export default function HomePage() {
  const trending = getTrendingVehicles().slice(0, 6);
  const latestUpdates = UPDATE_ARTICLES.slice(0, 3);
  const featuredGuides = BUYING_GUIDES.slice(0, 6);
  const evHighlights = ELECTRIC_VEHICLES.slice(0, 3);
  const techHighlights = AUTO_TECH_TOPICS.slice(0, 6);
  const maintenanceHighlights = MAINTENANCE_TOPICS.slice(0, 6);

  return (
    <div className="space-y-12 pb-8">
      {/* 728x90 TOP LEADERBOARD (Desktop) & 320x50 MOBILE BANNER */}
      <div className="pt-4">
        <BannerAd
          desktopPlacementId="mv-home-top-728x90"
          mobilePlacementId="mv-home-top-320x50"
        />
      </div>

      {/* HERO — DISCOVER YOUR NEXT RIDE */}
      <Hero />

      {/* VEHICLE CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#67DCEB] uppercase">
              Browse By Segment
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#F4FAFF] sm:text-3xl">
              Vehicle &amp; Knowledge Categories
            </h2>
          </div>
          <Link
            href="/finder"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#67DCEB] hover:underline"
          >
            Open Interactive Vehicle Finder
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.slug}
              href={cat.href}
              className="waterglass-card group flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0C1C2A]">
                <Image
                  src={cat.image}
                  alt={`${cat.title} category showcase`}
                  fill
                  sizes="(max-width: 768px) 100vw, 25vw"
                  className="object-cover transition duration-300 group-hover:scale-[1.03]"
                />
                <span className="absolute top-2.5 left-2.5 rounded-full border border-white/15 bg-[#07121C]/80 px-2.5 py-0.5 text-[10px] font-semibold text-[#67DCEB] backdrop-blur-md">
                  {cat.groupLabel}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-4">
                <h3 className="font-display text-base font-bold text-[#F4FAFF] group-hover:text-[#67DCEB]">
                  {cat.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#A5B8C8]">
                  {cat.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 468x60 SECONDARY BANNER (Between Categories & Trending Vehicles) */}
      <div className="flex justify-center px-4">
        <AdSlot placementId="mv-home-post-categories-468x60" />
      </div>

      {/* TRENDING VEHICLES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#38CDBB] uppercase">
              Verified Specifications &amp; Reference Pricing
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#F4FAFF] sm:text-3xl">
              Trending Vehicles in India
            </h2>
          </div>
          <Link
            href="/price-explorer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#F4FAFF] hover:border-[#67DCEB]/50 hover:text-[#67DCEB]"
          >
            <Calculator className="h-3.5 w-3.5 text-[#67DCEB]" aria-hidden="true" />
            Price Explorer &amp; Cost Calculator
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {trending.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} />
          ))}
        </div>
      </section>

      {/* NATIVE BANNER (Between Trending Vehicles & Latest Auto Information) */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <NativeBannerAd placementId="mv-home-native-editorial" />
      </div>

      {/* LATEST AUTOMOBILE INFORMATION + 300x250 DESKTOP SIDEBAR */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#67DCEB] uppercase">
              Factual Reporting · Dated &amp; Sourced
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#F4FAFF] sm:text-3xl">
              Latest Automobile Information &amp; Updates
            </h2>
          </div>
          <Link
            href="/updates"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#67DCEB] hover:underline"
          >
            All Updates
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="grid gap-6 md:grid-cols-3 lg:col-span-8 xl:col-span-9">
            {latestUpdates.map((item) => (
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

          <aside className="lg:col-span-4 xl:col-span-3 space-y-5">
            <AdSlot placementId="mv-home-sidebar-300x250" />
            <div className="waterglass-deep rounded-2xl p-4 space-y-2.5">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-[#F4FAFF]">
                <Compass className="h-4 w-4 text-[#67DCEB]" aria-hidden="true" />
                Research Shortcuts
              </h3>
              <ul className="space-y-1.5 text-xs text-[#A5B8C8]">
                <li>
                  <Link href="/finder" className="hover:text-[#67DCEB]">
                    → Filter by Budget, Fuel &amp; Mileage
                  </Link>
                </li>
                <li>
                  <Link href="/price-explorer" className="hover:text-[#67DCEB]">
                    → Check State RTO &amp; On-Road Estimates
                  </Link>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* VEHICLE COMPARISONS + 160x300 SECONDARY VERTICAL BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#5C9DF5] uppercase">
              Side-By-Side Specification Matchups
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#F4FAFF] sm:text-3xl">
              Popular Vehicle Comparisons
            </h2>
          </div>
          <Link
            href="/compare"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#67DCEB] hover:underline"
          >
            Build Custom Comparison
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="grid gap-4 md:grid-cols-2 lg:col-span-9 xl:col-span-10">
            {POPULAR_COMPARISONS.map((cmp) => (
              <Link
                key={cmp.id}
                href={`/compare?v=${cmp.vehicleIds.map(encodeURIComponent).join(",")}`}
                className="waterglass-card flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#5C9DF5]/35 bg-[#5C9DF5]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#5C9DF5]">
                    <GitCompareArrows className="h-3 w-3" aria-hidden="true" />
                    {cmp.categoryLabel}
                  </span>
                  <h3 className="font-display mt-3 text-base font-bold text-[#F4FAFF]">
                    {cmp.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#A5B8C8]">{cmp.subtitle}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#67DCEB]">
                  Compare Specifications
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <aside className="hidden lg:flex lg:col-span-3 xl:col-span-2 lg:justify-center lg:items-start">
            <AdSlot placementId="mv-home-sidebar-160x300" />
          </aside>
        </div>
      </section>

      {/* BUYING GUIDES + 160x600 DESKTOP SKYSCRAPER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#38CDBB] uppercase">
              Practical Decision Frameworks
            </p>
            <h2 className="font-display mt-1 text-2xl font-bold text-[#F4FAFF] sm:text-3xl">
              Buying Guides for Indian Buyers
            </h2>
          </div>
          <Link
            href="/buying-guides"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#67DCEB] hover:underline"
          >
            View All 16 Buying Guides
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-9 xl:col-span-10 xl:grid-cols-3">
            {featuredGuides.map((guide) => (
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

          <aside className="hidden lg:flex lg:col-span-3 xl:col-span-2 lg:justify-center lg:items-start">
            <AdSlot placementId="mv-home-sidebar-160x600" />
          </aside>
        </div>
      </section>

      {/* ELECTRIC VEHICLE DISCOVERIES */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="waterglass-panel rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#67DCEB] uppercase">
                <BatteryCharging className="h-4 w-4" aria-hidden="true" />
                Electric Mobility Research
              </p>
              <h2 className="font-display text-2xl font-bold text-[#F4FAFF] sm:text-3xl">
                Electric Vehicle Discoveries
              </h2>
              <p className="max-w-2xl text-xs text-[#A5B8C8] sm:text-sm">
                Compare LFP &amp; NMC battery packs, CCS2 DC fast charging times,
                claimed MIDC/ARAI ranges, and home charging running costs.
              </p>
            </div>
            <Link
              href="/category/electric-vehicles"
              className="rounded-xl bg-gradient-to-r from-[#67DCEB] to-[#38CDBB] px-4 py-2 text-xs font-bold text-[#07121C]"
            >
              Explore All EVs
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {evHighlights.map((ev) => (
              <VehicleCard key={ev.id} vehicle={ev} />
            ))}
          </div>
        </div>
      </section>

      {/* AUTO TECHNOLOGY + MAINTENANCE & OWNERSHIP */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 grid gap-8 lg:grid-cols-2">
        <div className="waterglass-deep rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#67DCEB] uppercase">
                <Cpu className="h-4 w-4" aria-hidden="true" />
                Engineering Explained Simply
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-[#F4FAFF]">
                Automotive Technology
              </h2>
            </div>
            <Link
              href="/auto-technology"
              className="text-xs font-semibold text-[#67DCEB] hover:underline"
            >
              All 16 Topics →
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {techHighlights.map((topic) => (
              <Link
                key={topic.slug}
                href={`/auto-technology/${topic.slug}`}
                className="waterglass-card rounded-xl p-4 block"
              >
                <p className="text-[10px] font-semibold text-[#38CDBB] uppercase">
                  {topic.domain}
                </p>
                <h3 className="font-display mt-1 text-sm font-bold text-[#F4FAFF]">
                  {topic.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>

        <div className="waterglass-deep rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38CDBB] uppercase">
                <Wrench className="h-4 w-4" aria-hidden="true" />
                Safe Upkeep &amp; Inspection
              </p>
              <h2 className="font-display mt-1 text-xl font-bold text-[#F4FAFF]">
                Maintenance &amp; Ownership Hub
              </h2>
            </div>
            <Link
              href="/maintenance"
              className="text-xs font-semibold text-[#67DCEB] hover:underline"
            >
              All 11 Guides →
            </Link>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {maintenanceHighlights.map((m) => (
              <Link
                key={m.slug}
                href={`/maintenance/${m.slug}`}
                className="waterglass-card rounded-xl p-4 block"
              >
                <p className="text-[10px] font-semibold text-[#5C9DF5] uppercase">
                  {m.appliesTo}
                </p>
                <h3 className="font-display mt-1 text-sm font-bold text-[#F4FAFF]">
                  {m.title}
                </h3>
              </Link>
            ))}
          </div>

          <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 text-xs text-[#A5B8C8]">
              <BookOpen className="h-4 w-4 text-[#67DCEB]" aria-hidden="true" />
              Includes dashboard warning lights &amp; EV battery care
            </span>
            <Link
              href="/maintenance/dashboard-warning-lights"
              className="text-xs font-semibold text-[#67DCEB] hover:underline shrink-0"
            >
              Warning Guide
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER BANNER AREA (Non-duplicating Transparency Strip — all 9 zones active once above) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="waterglass-panel rounded-2xl p-5 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <ShieldCheck
              className="mt-0.5 h-5 w-5 shrink-0 text-[#67DCEB]"
              aria-hidden="true"
            />
            <div>
              <p className="font-display text-sm font-bold text-[#F4FAFF]">
                Independent Research &amp; Transparent Advertising
              </p>
              <p className="text-xs text-[#A5B8C8]">
                MotorVista keeps all vehicle specifications, tools, and guides
                free without accounts or subscriptions.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <Link
              href="/advertising-disclosure"
              className="waterglass-pill rounded-xl px-3.5 py-2 font-semibold text-[#67DCEB] hover:border-[#67DCEB]/50"
            >
              Advertising Disclosure
            </Link>
            <Link
              href="/contact"
              className="waterglass-pill rounded-xl px-3.5 py-2 font-semibold text-[#F4FAFF] hover:border-white/30"
            >
              Advertise / Contact
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

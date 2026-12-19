"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";
import { ALL_VEHICLES } from "@/data/vehicles";
import { CATEGORIES } from "@/data/categories";
import { BUYING_GUIDES } from "@/data/guides";
import { AUTO_TECH_TOPICS } from "@/data/technology";
import { MAINTENANCE_TOPICS } from "@/data/maintenance";
import { UPDATE_ARTICLES } from "@/data/articles";
import { ACCESSORIES } from "@/data/accessories";
import { VehicleCard } from "@/components/VehicleCard";
import { ArticleCard } from "@/components/ArticleCard";

export function SearchResultsClient() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQ);

  const normalized = query.trim().toLowerCase();

  const matches = useMemo(() => {
    const terms = normalized.split(/\s+/).filter(Boolean);
    const hasMatch = (haystack: string) =>
      terms.length === 0 ||
      terms.every((t) => haystack.toLowerCase().includes(t));

    const vehicles = ALL_VEHICLES.filter((v) =>
      hasMatch(
        `${v.name} ${v.brandName} ${v.model} ${v.category} ${v.bodyType} ${v.overview} ${JSON.stringify(v.specs)}`
      )
    );

    const categories = normalized
      ? CATEGORIES.filter((c) =>
          hasMatch(`${c.title} ${c.description} ${c.groupLabel}`)
        )
      : [];

    const guides = BUYING_GUIDES.filter((g) =>
      hasMatch(`${g.title} ${g.category} ${g.summary}`)
    );

    const tech = AUTO_TECH_TOPICS.filter((t) =>
      hasMatch(`${t.title} ${t.domain} ${t.summary}`)
    );

    const maintenance = MAINTENANCE_TOPICS.filter((m) =>
      hasMatch(`${m.title} ${m.appliesTo} ${m.summary}`)
    );

    const updates = UPDATE_ARTICLES.filter((u) =>
      hasMatch(`${u.headline} ${u.category} ${u.summary}`)
    );

    const accessories = ACCESSORIES.filter((a) =>
      hasMatch(`${a.name} ${a.category} ${a.compatibility} ${a.overview}`)
    );

    return {
      vehicles,
      categories,
      guides,
      tech,
      maintenance,
      updates,
      accessories,
    };
  }, [normalized]);

  const totalCount =
    matches.vehicles.length +
    matches.categories.length +
    matches.guides.length +
    matches.tech.length +
    matches.maintenance.length +
    matches.updates.length +
    matches.accessories.length;

  return (
    <div className="space-y-8">
      <div className="waterglass-panel rounded-2xl p-5 space-y-3">
        <label htmlFor="live-search-input" className="block text-xs font-semibold text-[#67DCEB] uppercase">
          Instant Catalog &amp; Knowledge Search
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#A5B8C8]"
            aria-hidden="true"
          />
          <input
            id="live-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type vehicle, brand, engine, EV range, ABS, insurance, helmet..."
            className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] py-3 pr-4 pl-10 text-sm text-[#F4FAFF] placeholder-[#A5B8C8]"
          />
        </div>
        <p className="text-xs text-[#A5B8C8]">
          Showing <strong className="text-[#F4FAFF]">{totalCount}</strong> results
          {normalized ? ` for "${query.trim()}"` : " across MotorVista"}.
        </p>
      </div>

      {matches.categories.length > 0 ? (
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
            Matching Categories ({matches.categories.length})
          </h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {matches.categories.map((cat) => (
              <Link
                key={cat.slug}
                href={cat.href}
                className="waterglass-card rounded-2xl p-4"
              >
                <p className="text-xs font-semibold text-[#67DCEB]">{cat.groupLabel}</p>
                <p className="font-display mt-1 text-base font-bold text-[#F4FAFF]">
                  {cat.title}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {matches.vehicles.length > 0 ? (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
            Vehicles ({matches.vehicles.length})
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {matches.vehicles.map((v) => (
              <VehicleCard key={v.id} vehicle={v} />
            ))}
          </div>
        </section>
      ) : null}

      {matches.accessories.length > 0 ? (
        <section className="space-y-3">
          <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
            Automobile Accessories ({matches.accessories.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {matches.accessories.map((acc) => (
              <Link
                key={acc.id}
                href="/category/accessories"
                className="waterglass-card rounded-2xl p-5"
              >
                <p className="text-xs font-semibold text-[#38CDBB]">{acc.category}</p>
                <h3 className="font-display mt-1 text-base font-bold text-[#F4FAFF]">
                  {acc.name}
                </h3>
                <p className="mt-1 text-xs text-[#A5B8C8]">{acc.overview}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      {matches.guides.length > 0 ? (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
            Buying Guides ({matches.guides.length})
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.guides.map((g) => (
              <ArticleCard
                key={g.slug}
                href={`/buying-guides/${g.slug}`}
                title={g.title}
                summary={g.summary}
                badge={g.category}
                publishedDate={g.publishedDate}
                lastUpdated={g.lastUpdated}
              />
            ))}
          </div>
        </section>
      ) : null}

      {matches.tech.length > 0 ? (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
            Auto Technology Explainers ({matches.tech.length})
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.tech.map((t) => (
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
        </section>
      ) : null}

      {matches.maintenance.length > 0 ? (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
            Maintenance &amp; Ownership ({matches.maintenance.length})
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.maintenance.map((m) => (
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
        </section>
      ) : null}

      {matches.updates.length > 0 ? (
        <section className="space-y-4">
          <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
            Automobile Updates ({matches.updates.length})
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {matches.updates.map((u) => (
              <ArticleCard
                key={u.slug}
                href={`/updates/${u.slug}`}
                title={u.headline}
                summary={u.summary}
                badge={u.category}
                publishedDate={u.publishedDate}
                lastUpdated={u.lastUpdated}
              />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

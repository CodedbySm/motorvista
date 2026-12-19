"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, GitCompareArrows } from "lucide-react";
import type { VehicleRecord } from "@/data/types";
import { getCategoryLabel } from "@/data/vehicles";
import { formatINRRange } from "@/lib/security";
import { useComparison } from "@/context/ComparisonContext";

export function VehicleCard({ vehicle }: { vehicle: VehicleRecord }) {
  const { isInCompare, addToCompare, removeFromCompare } = useComparison();
  const selected = isInCompare(vehicle.id);

  const toggleCompare = () => {
    if (selected) {
      removeFromCompare(vehicle.id);
    } else {
      addToCompare(vehicle.id);
    }
  };

  return (
    <article className="waterglass-card flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="relative aspect-video w-full overflow-hidden bg-[#0C1C2A]">
        <Image
          src={vehicle.image}
          alt={`${vehicle.name} studio representation`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="rounded-full border border-white/20 bg-[#07121C]/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#67DCEB] backdrop-blur-md">
            {getCategoryLabel(vehicle.category)}
          </span>
          <span className="rounded-full border border-white/15 bg-[#07121C]/80 px-2.5 py-0.5 text-[11px] text-[#A5B8C8] backdrop-blur-md">
            {vehicle.bodyType}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="space-y-1">
          <p className="text-xs font-semibold tracking-wide text-[#38CDBB] uppercase">
            {vehicle.brandName} · MY {vehicle.modelYear}
          </p>
          <h3 className="font-display text-lg font-bold text-[#F4FAFF]">
            <Link
              href={`/vehicles/${vehicle.slug}`}
              className="hover:text-[#67DCEB]"
            >
              {vehicle.name}
            </Link>
          </h3>
        </div>

        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#A5B8C8]">
          {vehicle.overview}
        </p>

        {/* Key Specifications */}
        <dl className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-white/[0.03] p-3">
          {vehicle.cardHighlights.slice(0, 4).map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="truncate text-[10px] font-medium text-[#A5B8C8] uppercase">
                {item.label}
              </dt>
              <dd className="truncate text-xs font-semibold text-[#F4FAFF]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>

        {/* Price + Actions */}
        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-baseline justify-between gap-2 border-t border-white/10 pt-3">
            <div>
              <p className="text-[10px] text-[#A5B8C8] uppercase">
                Ref. Ex-Showroom
              </p>
              <p className="tabular-nums font-display text-sm font-bold text-[#F4FAFF]">
                {vehicle.priceMinINR
                  ? formatINRRange(
                      vehicle.priceMinINR,
                      vehicle.priceMaxINR ?? undefined
                    )
                  : "Verify with dealer"}
              </p>
            </div>
            <span className="text-[10px] text-[#A5B8C8]">
              Verified {vehicle.lastVerifiedDate}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/vehicles/${vehicle.slug}`}
              className="flex-1 rounded-xl bg-gradient-to-r from-[#67DCEB] to-[#38CDBB] px-3 py-2 text-center text-xs font-bold text-[#07121C] transition hover:brightness-105"
            >
              View Details
            </Link>
            <button
              type="button"
              onClick={toggleCompare}
              aria-pressed={selected}
              className={`inline-flex items-center gap-1 rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                selected
                  ? "border-[#38CDBB]/60 bg-[#38CDBB]/20 text-[#38CDBB]"
                  : "border-white/16 bg-white/6 text-[#F4FAFF] hover:border-[#67DCEB]/50 hover:text-[#67DCEB]"
              }`}
            >
              {selected ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  Added
                </>
              ) : (
                <>
                  <GitCompareArrows className="h-3.5 w-3.5" aria-hidden="true" />
                  Compare
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

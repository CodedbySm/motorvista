"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Info, MapPin } from "lucide-react";
import { ALL_VEHICLES, getVehicleBySlug } from "@/data/vehicles";
import { formatINR } from "@/lib/security";

interface StateTaxRule {
  id: string;
  cityState: string;
  iceCarTaxPct: number;
  evTaxPct: number;
  twoWheelerIcePct: number;
  twoWheelerEvPct: number;
  note: string;
}

const INDIAN_REGIONS: StateTaxRule[] = [
  {
    id: "delhi",
    cityState: "New Delhi (DL)",
    iceCarTaxPct: 0.085,
    evTaxPct: 0.0,
    twoWheelerIcePct: 0.06,
    twoWheelerEvPct: 0.0,
    note: "Approximate reference slab; Delhi EV policy exemptions may change upon policy renewal.",
  },
  {
    id: "maharashtra",
    cityState: "Mumbai / Pune, Maharashtra (MH)",
    iceCarTaxPct: 0.12,
    evTaxPct: 0.0,
    twoWheelerIcePct: 0.1,
    twoWheelerEvPct: 0.0,
    note: "Approximate MH private-vehicle tax slab (petrol/diesel rates differ; EVs currently enjoy concessional tax).",
  },
  {
    id: "karnataka",
    cityState: "Bengaluru, Karnataka (KA)",
    iceCarTaxPct: 0.16,
    evTaxPct: 0.04,
    twoWheelerIcePct: 0.12,
    twoWheelerEvPct: 0.02,
    note: "Karnataka applies higher lifetime road tax slabs; EVs above ₹25L may carry additional tax.",
  },
  {
    id: "tamil-nadu",
    cityState: "Chennai, Tamil Nadu (TN)",
    iceCarTaxPct: 0.13,
    evTaxPct: 0.0,
    twoWheelerIcePct: 0.1,
    twoWheelerEvPct: 0.0,
    note: "Approximate TN slab; confirm current EV tax waiver expiry before booking.",
  },
  {
    id: "telangana",
    cityState: "Hyderabad, Telangana (TS/TG)",
    iceCarTaxPct: 0.14,
    evTaxPct: 0.0,
    twoWheelerIcePct: 0.11,
    twoWheelerEvPct: 0.0,
    note: "Approximate Telangana life-tax estimate; check 2nd-vehicle surcharge if applicable.",
  },
  {
    id: "gujarat",
    cityState: "Ahmedabad, Gujarat (GJ)",
    iceCarTaxPct: 0.06,
    evTaxPct: 0.01,
    twoWheelerIcePct: 0.06,
    twoWheelerEvPct: 0.01,
    note: "Approximate Gujarat private registration slab.",
  },
];

export function PriceExplorer({
  onSelectVehiclePrice,
}: {
  onSelectVehiclePrice?: (priceINR: number, isEV: boolean) => void;
}) {
  const searchParams = useSearchParams();
  const paramSlug = searchParams.get("vehicle");
  const validParamSlug =
    paramSlug && getVehicleBySlug(paramSlug) ? paramSlug : null;

  const [manualSelection, setManualSelection] = useState<{
    slug: string;
    variantIdx: number;
  } | null>(null);

  const selectedSlug =
    manualSelection?.slug ?? validParamSlug ?? ALL_VEHICLES[0].slug;
  const variantIdx = manualSelection?.variantIdx ?? 0;

  const [regionId, setRegionId] = useState("delhi");

  const vehicle = useMemo(
    () => getVehicleBySlug(selectedSlug) ?? ALL_VEHICLES[0],
    [selectedSlug]
  );
  const variant = vehicle.variants[variantIdx] ?? vehicle.variants[0];
  const region =
    INDIAN_REGIONS.find((r) => r.id === regionId) ?? INDIAN_REGIONS[0];

  const breakdown = useMemo(() => {
    const exShowroom = variant?.exShowroomINR ?? 0;
    const isEV =
      vehicle.category === "electric-cars" ||
      vehicle.category === "electric-bikes" ||
      (vehicle.category === "scooters" && vehicle.powertrainKind === "Electric");
    const isTwoWheeler =
      vehicle.category === "bikes" ||
      vehicle.category === "scooters" ||
      vehicle.category === "electric-bikes";

    const rtoRate = isTwoWheeler
      ? isEV
        ? region.twoWheelerEvPct
        : region.twoWheelerIcePct
      : isEV
        ? region.evTaxPct
        : region.iceCarTaxPct;

    const estimatedRto = Math.round(exShowroom * rtoRate);
    // Approximate comprehensive 1+3 car / 1+5 two-wheeler baseline estimate
    const estimatedInsurance = Math.round(
      exShowroom * (isTwoWheeler ? 0.055 : 0.042)
    );
    const tcs = !isTwoWheeler && exShowroom > 1000000 ? Math.round(exShowroom * 0.01) : 0;
    const fastagAndReg = isTwoWheeler ? 1500 : 2800;
    const estimatedOnRoad =
      exShowroom + estimatedRto + estimatedInsurance + tcs + fastagAndReg;

    return {
      exShowroom,
      isEV,
      rtoRate,
      estimatedRto,
      estimatedInsurance,
      tcs,
      fastagAndReg,
      estimatedOnRoad,
    };
  }, [variant, vehicle, region]);

  return (
    <section className="waterglass-panel rounded-3xl p-6 sm:p-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/12 pb-4">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[#67DCEB] uppercase">
            Indian Price Explorer
          </p>
          <h2 className="font-display mt-1 text-2xl font-bold text-[#F4FAFF]">
            Ex-Showroom vs Estimated On-Road Breakdown
          </h2>
          <p className="mt-1 text-xs text-[#A5B8C8]">
            Clearly separates manufacturer reference ex-showroom prices from estimated state RTO tax and insurance.
          </p>
        </div>
        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-[#A5B8C8]">
          Verified: {vehicle.lastVerifiedDate}
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div>
          <label
            htmlFor="pe-vehicle"
            className="mb-1.5 block text-xs font-semibold text-[#A5B8C8]"
          >
            Select Vehicle
          </label>
          <select
            id="pe-vehicle"
            value={vehicle.slug}
            onChange={(e) => {
              setManualSelection({ slug: e.target.value, variantIdx: 0 });
            }}
            className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2.5 text-sm text-[#F4FAFF]"
          >
            {ALL_VEHICLES.map((v) => (
              <option key={v.id} value={v.slug}>
                {v.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="pe-variant"
            className="mb-1.5 block text-xs font-semibold text-[#A5B8C8]"
          >
            Select Variant
          </label>
          <select
            id="pe-variant"
            value={variantIdx}
            onChange={(e) =>
              setManualSelection({
                slug: selectedSlug,
                variantIdx: Number(e.target.value),
              })
            }
            className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2.5 text-sm text-[#F4FAFF]"
          >
            {vehicle.variants.map((vr, i) => (
              <option key={vr.name} value={i}>
                {vr.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="pe-region"
            className="mb-1.5 block text-xs font-semibold text-[#A5B8C8]"
          >
            City / State RTO Slab
          </label>
          <select
            id="pe-region"
            value={regionId}
            onChange={(e) => setRegionId(e.target.value)}
            className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2.5 text-sm text-[#F4FAFF]"
          >
            {INDIAN_REGIONS.map((r) => (
              <option key={r.id} value={r.id}>
                {r.cityState}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Price Breakdown Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="waterglass-deep rounded-2xl p-4">
          <p className="text-[11px] font-semibold text-[#A5B8C8] uppercase">
            Ref. Ex-Showroom
          </p>
          <p className="tabular-nums font-display mt-1 text-xl font-bold text-[#F4FAFF]">
            {formatINR(breakdown.exShowroom)}
          </p>
          <p className="mt-1 text-[11px] text-[#A5B8C8]">
            {variant.fuelOrPowertrain} · {variant.transmission}
          </p>
        </div>

        <div className="waterglass-deep rounded-2xl p-4">
          <p className="text-[11px] font-semibold text-[#A5B8C8] uppercase">
            Est. State RTO ({Math.round(breakdown.rtoRate * 100)}%)
          </p>
          <p className="tabular-nums font-display mt-1 text-xl font-bold text-[#67DCEB]">
            {formatINR(breakdown.estimatedRto)}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#A5B8C8]">
            <MapPin className="h-3 w-3" aria-hidden="true" />
            {region.cityState}
          </p>
        </div>

        <div className="waterglass-deep rounded-2xl p-4">
          <p className="text-[11px] font-semibold text-[#A5B8C8] uppercase">
            Est. Insurance &amp; Reg.
          </p>
          <p className="tabular-nums font-display mt-1 text-xl font-bold text-[#F4FAFF]">
            {formatINR(
              breakdown.estimatedInsurance + breakdown.fastagAndReg + breakdown.tcs
            )}
          </p>
          <p className="mt-1 text-[11px] text-[#A5B8C8]">
            Includes TP+OD est.{breakdown.tcs > 0 ? " + 1% TCS" : ""}
          </p>
        </div>

        <div className="rounded-2xl border border-[#38CDBB]/45 bg-[#38CDBB]/10 p-4">
          <p className="text-[11px] font-semibold text-[#38CDBB] uppercase">
            Est. On-Road Total
          </p>
          <p className="tabular-nums font-display mt-1 text-2xl font-bold text-[#F4FAFF]">
            {formatINR(breakdown.estimatedOnRoad)}
          </p>
          <p className="mt-1 text-[11px] text-[#A5B8C8]">
            Indicative estimate only
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-xs text-[#A5B8C8]">
        <p className="flex items-start gap-2">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#67DCEB]" aria-hidden="true" />
          <span>
            {region.note} {vehicle.priceBasis}
          </span>
        </p>
        <div className="flex flex-wrap gap-2">
          {onSelectVehiclePrice ? (
            <button
              type="button"
              onClick={() =>
                onSelectVehiclePrice(breakdown.estimatedOnRoad, breakdown.isEV)
              }
              className="rounded-xl border border-[#67DCEB]/45 bg-[#67DCEB]/15 px-3 py-1.5 text-xs font-semibold text-[#67DCEB] hover:bg-[#67DCEB]/25"
            >
              Use This Price in Cost Calculator
            </button>
          ) : null}
          <Link
            href={`/vehicles/${vehicle.slug}`}
            className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#F4FAFF] hover:text-[#67DCEB]"
          >
            View Full Vehicle Specs
          </Link>
        </div>
      </div>
    </section>
  );
}

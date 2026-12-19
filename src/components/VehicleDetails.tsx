"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GitCompareArrows,
  IndianRupee,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import type { SpecRow, VehicleRecord } from "@/data/types";
import {
  getCategoryLabel,
  getCompatibleComparisonVehicles,
  getVehicleBySlug,
} from "@/data/vehicles";
import { useComparison } from "@/context/ComparisonContext";
import { formatINR, formatINRRange, sanitizeExternalUrl } from "@/lib/security";
import { SpecificationTable } from "@/components/SpecificationTable";
import { VehicleCard } from "@/components/VehicleCard";
import { AdSlot } from "@/components/ads/AdSlot";
import { NativeBannerAd } from "@/components/ads/NativeBannerAd";
import { SidebarAd } from "@/components/ads/SidebarAd";

function buildSpecGroups(vehicle: VehicleRecord): {
  primaryTitle: string;
  primaryRows: SpecRow[];
  secondaryTitle: string;
  secondaryRows: SpecRow[];
} {
  if (vehicle.category === "cars") {
    const s = vehicle.specs;
    return {
      primaryTitle: "Engine, Transmission & Efficiency",
      primaryRows: [
        { label: "Engine", value: s.engine },
        { label: "Fuel Type", value: s.fuelType },
        { label: "Transmission", value: s.transmission },
        { label: "Power Output", value: s.power },
        { label: "Torque", value: s.torque },
        {
          label: "Claimed Mileage",
          value: s.claimedMileage,
          note: "Manufacturer / ARAI certified reference figure",
        },
        {
          label: "Independently Tested Mileage",
          value: s.testedMileage,
          note: "Distinct from laboratory claimed values",
        },
      ],
      secondaryTitle: "Dimensions, Safety & Equipment",
      secondaryRows: [
        { label: "Dimensions", value: s.dimensions },
        { label: "Seating Capacity", value: `${s.seatingCapacity} Persons` },
        { label: "Boot Capacity", value: s.bootCapacity },
        { label: "Airbags", value: s.airbags },
        { label: "Safety Features", value: s.safetyFeatures },
        { label: "Infotainment", value: s.infotainment },
        { label: "Warranty", value: s.warranty },
      ],
    };
  }

  if (vehicle.category === "bikes") {
    const s = vehicle.specs;
    return {
      primaryTitle: "Engine, Gearbox & Fuel Economy",
      primaryRows: [
        { label: "Engine Displacement", value: s.engineDisplacement },
        { label: "Engine Type", value: s.engineType },
        { label: "Power Output", value: s.power },
        { label: "Torque", value: s.torque },
        { label: "Transmission", value: s.transmission },
        {
          label: "Claimed Mileage",
          value: s.claimedMileage,
          note: "Manufacturer / WMTC reference figure",
        },
        { label: "Independently Tested Mileage", value: s.testedMileage },
      ],
      secondaryTitle: "Chassis, Brakes, Tyres & Safety",
      secondaryRows: [
        { label: "Fuel Tank Capacity", value: s.fuelTankCapacity },
        { label: "Weight", value: s.weight },
        { label: "Brakes", value: s.brakes },
        { label: "Suspension", value: s.suspension },
        { label: "Tyres", value: s.tyres },
        { label: "Safety Features", value: s.safetyFeatures },
      ],
    };
  }

  if (vehicle.category === "scooters") {
    const s = vehicle.specs;
    const primaryRows: SpecRow[] = [
      { label: "Powertrain Type", value: s.powertrainType },
      { label: "Engine / Electric Motor", value: s.engineOrMotor },
      {
        label: s.powertrainType === "Electric" ? "Claimed Range" : "Claimed Mileage",
        value: s.claimedMileageOrRange,
        note: "Manufacturer / IDC certified figure",
      },
      {
        label:
          s.powertrainType === "Electric"
            ? "Independently Tested Range"
            : "Independently Tested Mileage",
        value: s.testedMileageOrRange,
      },
    ];
    if (s.batteryCapacity) {
      primaryRows.push({ label: "Battery Capacity", value: s.batteryCapacity });
    }
    if (s.chargingInformation) {
      primaryRows.push({
        label: "Charging Information",
        value: s.chargingInformation,
      });
    }
    if (s.fuelTankCapacity) {
      primaryRows.push({ label: "Fuel Tank Capacity", value: s.fuelTankCapacity });
    }
    return {
      primaryTitle: "Powertrain, Range / Mileage & Energy",
      primaryRows,
      secondaryTitle: "Storage, Weight, Brakes & Warranty",
      secondaryRows: [
        { label: "Storage", value: s.storage },
        { label: "Weight", value: s.weight },
        { label: "Brakes", value: s.brakes },
        { label: "Features", value: s.features },
        { label: "Warranty", value: s.warranty },
      ],
    };
  }

  if (vehicle.category === "electric-cars" || vehicle.category === "electric-bikes") {
    const s = vehicle.specs;
    return {
      primaryTitle: "Battery, Motor, Range & Charging",
      primaryRows: [
        { label: "Battery Capacity", value: s.batteryCapacity },
        { label: "Motor Power", value: s.motorPower },
        {
          label: "Claimed Range",
          value: s.claimedRange,
          note: "Certified MIDC / ARAI / IDC figure",
        },
        { label: "Independently Tested Range", value: s.testedRange },
        { label: "Charging Time", value: s.chargingTime },
        { label: "Charging Connector", value: s.chargingConnector },
        { label: "Charging Options", value: s.chargingOptions },
      ],
      secondaryTitle: "Warranty, Safety & EV Ownership",
      secondaryRows: [
        ...(s.seatingCapacity
          ? [{ label: "Seating Capacity", value: `${s.seatingCapacity} Persons` }]
          : []),
        { label: "Safety Features", value: s.safetyFeatures },
        { label: "Battery Warranty", value: s.batteryWarranty },
        { label: "Vehicle Warranty", value: s.vehicleWarranty },
        { label: "Ownership Information", value: s.ownershipInformation },
      ],
    };
  }

  // Hybrid vehicles
  if (vehicle.category === "hybrid-vehicles") {
    const s = vehicle.specs;
    return {
      primaryTitle: "Hybrid Powertrain & Fuel Efficiency",
      primaryRows: [
        { label: "Hybrid System Type", value: s.hybridType },
        { label: "Internal Combustion Engine", value: s.engine },
        { label: "Electric Motor", value: s.electricMotor },
        { label: "Combined System Power", value: s.combinedPower },
        { label: "Hybrid Battery", value: s.battery },
        { label: "Transmission", value: s.transmission },
        { label: "Claimed Fuel Efficiency", value: s.fuelEfficiency },
        { label: "Independently Tested Efficiency", value: s.testedEfficiency },
      ],
      secondaryTitle: "Driving Modes, Safety & Warranty",
      secondaryRows: [
        { label: "Available Driving Modes", value: s.drivingModes },
        { label: "Seating Capacity", value: `${s.seatingCapacity} Persons` },
        { label: "Safety Features", value: s.safetyFeatures },
        { label: "Warranty", value: s.warranty },
      ],
    };
  }

  return {
    primaryTitle: "Specifications",
    primaryRows: [],
    secondaryTitle: "Additional Details",
    secondaryRows: [],
  };
}

export function VehicleDetails({ vehicle }: { vehicle: VehicleRecord }) {
  const { isInCompare, addToCompare, removeFromCompare } = useComparison();
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);
  const inCompare = isInCompare(vehicle.id);
  const selectedVariant = vehicle.variants[selectedVariantIdx] ?? vehicle.variants[0];

  const { primaryTitle, primaryRows, secondaryTitle, secondaryRows } =
    buildSpecGroups(vehicle);

  const similarVehicles = vehicle.similarVehicleIds
    .map((id) => getVehicleBySlug(id))
    .filter((v): v is VehicleRecord => Boolean(v));

  const comparisonTargets = getCompatibleComparisonVehicles(vehicle).slice(0, 3);

  return (
    <div className="space-y-8">
      {/* 1–5: Hero Product Card (Images, Name, Brand/Model, Overview, Launch Date) */}
      <section className="waterglass-panel overflow-hidden rounded-3xl">
        <div className="grid gap-6 lg:grid-cols-12">
          <div className="relative min-h-[250px] bg-[#0C1C2A] sm:min-h-[340px] lg:col-span-6">
            <Image
              src={vehicle.image}
              alt={`${vehicle.name} studio photograph`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-[#67DCEB]/45 bg-[#07121C]/85 px-3 py-1 text-xs font-semibold text-[#67DCEB] backdrop-blur-md">
                {getCategoryLabel(vehicle.category)}
              </span>
              <span className="rounded-full border border-white/15 bg-[#07121C]/85 px-3 py-1 text-xs text-[#F4FAFF] backdrop-blur-md">
                {vehicle.bodyType}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-between space-y-5 p-6 sm:p-8 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#A5B8C8]">
                <span className="font-semibold text-[#38CDBB] uppercase">
                  {vehicle.brandName} · Model: {vehicle.model}
                </span>
                <span>|</span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5 text-[#67DCEB]" aria-hidden="true" />
                  Launch / Update: {vehicle.launchDate} (MY {vehicle.modelYear})
                </span>
              </div>

              <h1 className="font-display text-2xl font-bold text-[#F4FAFF] sm:text-4xl">
                {vehicle.name}
              </h1>

              <p className="text-sm leading-relaxed text-[#A5B8C8]">
                {vehicle.overview}
              </p>
            </div>

            {/* Pricing Snapshot */}
            <div className="waterglass-deep rounded-2xl p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <p className="text-[11px] font-semibold tracking-wider text-[#67DCEB] uppercase">
                    Reference Ex-Showroom Range (India)
                  </p>
                  <p className="tabular-nums font-display mt-0.5 text-xl font-bold text-[#F4FAFF]">
                    {vehicle.priceMinINR
                      ? formatINRRange(
                          vehicle.priceMinINR,
                          vehicle.priceMaxINR ?? undefined
                        )
                      : "Verify with authorized dealer"}
                  </p>
                </div>
                <Link
                  href={`/price-explorer?vehicle=${encodeURIComponent(vehicle.slug)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#67DCEB]/40 bg-[#67DCEB]/12 px-3 py-1.5 text-xs font-semibold text-[#67DCEB] hover:bg-[#67DCEB]/20"
                >
                  <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
                  On-Road &amp; Cost Explorer
                </Link>
              </div>
              <p className="mt-2 text-xs text-[#A5B8C8]">{vehicle.priceBasis}</p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  inCompare
                    ? removeFromCompare(vehicle.id)
                    : addToCompare(vehicle.id)
                }
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition ${
                  inCompare
                    ? "border border-[#38CDBB] bg-[#38CDBB]/20 text-[#38CDBB]"
                    : "bg-gradient-to-r from-[#67DCEB] to-[#38CDBB] text-[#07121C] hover:brightness-105"
                }`}
              >
                <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
                {inCompare ? "Added to Compare Tray" : "Add to Vehicle Compare"}
              </button>

              <Link
                href={`/compare?v=${encodeURIComponent(vehicle.slug)}`}
                className="waterglass-pill inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-[#F4FAFF] hover:border-[#67DCEB]/50 hover:text-[#67DCEB]"
              >
                Open Comparison Tool
              </Link>

              <a
                href={sanitizeExternalUrl(vehicle.officialReferenceUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A5B8C8] hover:text-[#67DCEB]"
              >
                Official Manufacturer Source
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Required Ad Placement After Overview */}
      <div className="flex justify-center">
        <AdSlot placementId="mv-vehicle-overview-468x60" />
        <AdSlot placementId="mv-vehicle-overview-320x50" />
      </div>

      {/* Main Content + Desktop Sidebar Layout */}
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8">
          {/* 6: Available Variants */}
          <section className="space-y-4">
            <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
              Available Variants &amp; Reference Ex-Showroom Pricing
            </h2>
            <div className="flex flex-wrap gap-2">
              {vehicle.variants.map((variant, idx) => (
                <button
                  key={variant.name}
                  type="button"
                  onClick={() => setSelectedVariantIdx(idx)}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition ${
                    idx === selectedVariantIdx
                      ? "border-[#67DCEB] bg-[#67DCEB]/15 text-[#F4FAFF]"
                      : "border-white/14 bg-white/5 text-[#A5B8C8] hover:border-white/30"
                  }`}
                >
                  <span className="block font-semibold">{variant.name}</span>
                  <span className="tabular-nums text-[11px] text-[#67DCEB]">
                    {variant.exShowroomINR
                      ? formatINR(variant.exShowroomINR)
                      : "Verify price"}
                  </span>
                </button>
              ))}
            </div>

            {selectedVariant ? (
              <div className="waterglass-deep rounded-2xl p-4 text-xs text-[#A5B8C8]">
                <p className="font-semibold text-[#F4FAFF]">
                  Selected Trim: {selectedVariant.name}
                </p>
                <p className="mt-1">
                  Powertrain: {selectedVariant.fuelOrPowertrain} · Transmission:{" "}
                  {selectedVariant.transmission} · Reference Ex-Showroom:{" "}
                  <span className="tabular-nums font-bold text-[#67DCEB]">
                    {selectedVariant.exShowroomINR
                      ? formatINR(selectedVariant.exShowroomINR)
                      : "Verify with dealer"}
                  </span>
                </p>
              </div>
            ) : null}
          </section>

          {/* 7–13: Category-Specific Full Specifications */}
          <SpecificationTable title={primaryTitle} rows={primaryRows} />
          <SpecificationTable title={secondaryTitle} rows={secondaryRows} />

          {/* Native Banner Between Specs & Editorial Assessment */}
          <NativeBannerAd placementId="mv-vehicle-native-sections" />

          {/* 15: Editorial Assessment (Pros & Cons clearly separated from Manufacturer Specs) */}
          <section className="waterglass-panel rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
                MotorVista Editorial Assessment (Pros &amp; Cons)
              </h2>
              <span className="rounded-full border border-[#5C9DF5]/40 bg-[#5C9DF5]/15 px-3 py-0.5 text-[11px] font-semibold text-[#5C9DF5]">
                Editorial Opinion · Separate From Official Specs
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div className="rounded-xl border border-[#38CDBB]/30 bg-[#38CDBB]/8 p-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-[#38CDBB]">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Key Strengths
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#F4FAFF]/90">
                  {vehicle.editorialPros.map((pro) => (
                    <li key={pro} className="flex gap-2">
                      <span className="text-[#38CDBB]">•</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-amber-400/30 bg-amber-500/8 p-4">
                <h3 className="flex items-center gap-2 text-sm font-bold text-amber-300">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                  Trade-Offs to Consider
                </h3>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#F4FAFF]/90">
                  {vehicle.editorialCons.map((con) => (
                    <li key={con} className="flex gap-2">
                      <span className="text-amber-300">•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 16 & 17: Ownership Considerations & Suitable Users */}
          <section className="grid gap-5 md:grid-cols-2">
            <div className="waterglass-deep rounded-2xl p-5">
              <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#F4FAFF]">
                <ShieldCheck className="h-4 w-4 text-[#67DCEB]" aria-hidden="true" />
                Ownership Considerations
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#A5B8C8]">
                {vehicle.ownershipConsiderations.map((item) => (
                  <li key={item} className="flex gap-2">
                    <span className="text-[#67DCEB]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="waterglass-deep rounded-2xl p-5">
              <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#F4FAFF]">
                <Users className="h-4 w-4 text-[#38CDBB]" aria-hidden="true" />
                Suitable Users
              </h2>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#A5B8C8]">
                {vehicle.suitableUsers.map((user) => (
                  <li key={user} className="flex gap-2">
                    <span className="text-[#38CDBB]">•</span>
                    <span>{user}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* 19, 20, 21: Related Comparisons, Official Reference & Last Verified Date */}
          <section className="waterglass-deep rounded-2xl p-5 space-y-4">
            <h2 className="flex items-center gap-2 font-display text-base font-bold text-[#F4FAFF]">
              <Sparkles className="h-4 w-4 text-[#67DCEB]" aria-hidden="true" />
              Related Comparisons &amp; Official Reference
            </h2>

            {comparisonTargets.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {comparisonTargets.map((target) => (
                  <Link
                    key={target.id}
                    href={`/compare?v=${encodeURIComponent(vehicle.slug)},${encodeURIComponent(target.slug)}`}
                    className="waterglass-pill rounded-xl px-3 py-1.5 text-xs font-medium text-[#F4FAFF] hover:border-[#67DCEB]/50 hover:text-[#67DCEB]"
                  >
                    Compare {vehicle.model} vs {target.model}
                  </Link>
                ))}
              </div>
            ) : null}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 text-xs text-[#A5B8C8]">
              <a
                href={sanitizeExternalUrl(vehicle.officialReferenceUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-[#67DCEB] hover:underline"
              >
                {vehicle.officialReferenceLabel}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <span>
                Last Verified Date:{" "}
                <strong className="text-[#F4FAFF]">{vehicle.lastVerifiedDate}</strong>
              </span>
            </div>
          </section>
        </div>

        {/* Desktop Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="sticky top-24 space-y-6">
            <SidebarAd
              primaryPlacementId="mv-vehicle-sidebar-300x250"
              secondaryPlacementId="mv-vehicle-sidebar-160x300"
            />
            <div className="waterglass-deep rounded-2xl p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-[#F4FAFF]">
                Estimate Running Cost
              </h3>
              <p className="text-xs leading-relaxed text-[#A5B8C8]">
                Test how your daily commute distance, fuel or electricity tariff, and
                state RTO taxes affect 5-year ownership costs.
              </p>
              <Link
                href={`/price-explorer?vehicle=${encodeURIComponent(vehicle.slug)}`}
                className="block rounded-xl bg-gradient-to-r from-[#67DCEB] to-[#38CDBB] px-4 py-2.5 text-center text-xs font-bold text-[#07121C]"
              >
                Open Ownership Cost Calculator
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* 18: Similar Vehicles */}
      {similarVehicles.length > 0 ? (
        <section className="space-y-4 pt-4">
          <h2 className="font-display text-2xl font-bold text-[#F4FAFF]">
            Similar Vehicles to Research
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {similarVehicles.map((sim) => (
              <VehicleCard key={sim.id} vehicle={sim} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}

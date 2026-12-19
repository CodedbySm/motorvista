"use client";

import React, { useMemo, useState } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import type { VehicleRecord } from "@/data/types";
import { VehicleGrid } from "@/components/VehicleGrid";

function getFuelLabel(v: VehicleRecord): string {
  if (v.category === "electric-cars" || v.category === "electric-bikes") {
    return "Electric";
  }
  if (v.category === "hybrid-vehicles") return "Hybrid";
  if (v.category === "scooters") return v.powertrainKind;
  if (v.category === "cars") return v.specs.fuelType;
  return "Petrol";
}

function getTransmissionLabel(v: VehicleRecord): string {
  if (v.category === "cars") return v.specs.transmission;
  if (v.category === "bikes") return v.specs.transmission;
  if (v.category === "hybrid-vehicles") return v.specs.transmission;
  return "Automatic / Direct Drive";
}

function getSeatingCapacity(v: VehicleRecord): number {
  if (v.category === "cars") return v.specs.seatingCapacity;
  if (v.category === "hybrid-vehicles") return v.specs.seatingCapacity;
  if (v.category === "electric-cars") return v.specs.seatingCapacity ?? 5;
  return 2;
}

export function VehicleFinder({
  initialVehicles,
  lockCategory = false,
}: {
  initialVehicles: VehicleRecord[];
  lockCategory?: boolean;
}) {
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [brandFilter, setBrandFilter] = useState("all");
  const [budgetMax, setBudgetMax] = useState("all");
  const [fuelFilter, setFuelFilter] = useState("all");
  const [transmissionFilter, setTransmissionFilter] = useState("all");
  const [seatingFilter, setSeatingFilter] = useState("all");
  const [bodyTypeFilter, setBodyTypeFilter] = useState("all");
  const [minEfficiency, setMinEfficiency] = useState("0");

  const brands = useMemo(
    () => Array.from(new Set(initialVehicles.map((v) => v.brandName))).sort(),
    [initialVehicles]
  );

  const bodyTypes = useMemo(
    () => Array.from(new Set(initialVehicles.map((v) => v.bodyType))).sort(),
    [initialVehicles]
  );

  const filteredVehicles = useMemo(() => {
    const maxINR = budgetMax === "all" ? Infinity : Number(budgetMax);
    const minEff = Number(minEfficiency) || 0;

    return initialVehicles.filter((v) => {
      if (!lockCategory && categoryFilter !== "all" && v.category !== categoryFilter) {
        return false;
      }
      if (brandFilter !== "all" && v.brandName !== brandFilter) return false;
      if (bodyTypeFilter !== "all" && v.bodyType !== bodyTypeFilter) return false;

      if (Number.isFinite(maxINR) && (v.priceMinINR ?? Infinity) > maxINR) {
        return false;
      }

      if (fuelFilter !== "all") {
        const fuelStr = getFuelLabel(v).toLowerCase();
        if (!fuelStr.includes(fuelFilter.toLowerCase())) return false;
      }

      if (transmissionFilter !== "all") {
        const transStr = getTransmissionLabel(v).toLowerCase();
        if (transmissionFilter === "manual" && !transStr.includes("manual") && !transStr.includes("mt") && !transStr.includes("speed")) {
          return false;
        }
        if (
          transmissionFilter === "automatic" &&
          !transStr.includes("auto") &&
          !transStr.includes("amt") &&
          !transStr.includes("cvt") &&
          !transStr.includes("ivt") &&
          !transStr.includes("dct") &&
          !transStr.includes("dca") &&
          !transStr.includes("direct")
        ) {
          return false;
        }
      }

      if (seatingFilter !== "all") {
        const seats = getSeatingCapacity(v);
        if (seatingFilter === "7" && seats < 7) return false;
        if (seatingFilter === "5" && seats < 5) return false;
        if (seatingFilter === "2" && seats !== 2) return false;
      }

      if (minEff > 0 && (v.efficiencyNumeric ?? 0) < minEff) {
        return false;
      }

      return true;
    });
  }, [
    initialVehicles,
    lockCategory,
    categoryFilter,
    brandFilter,
    bodyTypeFilter,
    budgetMax,
    fuelFilter,
    transmissionFilter,
    seatingFilter,
    minEfficiency,
  ]);

  const resetFilters = () => {
    setCategoryFilter("all");
    setBrandFilter("all");
    setBudgetMax("all");
    setFuelFilter("all");
    setTransmissionFilter("all");
    setSeatingFilter("all");
    setBodyTypeFilter("all");
    setMinEfficiency("0");
  };

  return (
    <div className="space-y-6">
      <section
        aria-label="Vehicle Discovery Filters"
        className="waterglass-panel rounded-2xl p-5"
      >
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#67DCEB]" aria-hidden="true" />
            <h2 className="font-display text-base font-bold text-[#F4FAFF]">
              Filter Vehicles ({filteredVehicles.length} matching)
            </h2>
          </div>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#A5B8C8] hover:text-[#F4FAFF]"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Filters
          </button>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {!lockCategory ? (
            <div>
              <label
                htmlFor="finder-category"
                className="mb-1 block text-[11px] font-semibold text-[#A5B8C8]"
              >
                Category
              </label>
              <select
                id="finder-category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-xs text-[#F4FAFF]"
              >
                <option value="all">All Vehicle Categories</option>
                <option value="cars">Cars</option>
                <option value="bikes">Bikes</option>
                <option value="scooters">Scooters</option>
                <option value="electric-cars">Electric Cars</option>
                <option value="electric-bikes">Electric Bikes</option>
                <option value="hybrid-vehicles">Hybrid Vehicles</option>
              </select>
            </div>
          ) : null}

          <div>
            <label
              htmlFor="finder-brand"
              className="mb-1 block text-[11px] font-semibold text-[#A5B8C8]"
            >
              Brand
            </label>
            <select
              id="finder-brand"
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-xs text-[#F4FAFF]"
            >
              <option value="all">All Brands</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="finder-budget"
              className="mb-1 block text-[11px] font-semibold text-[#A5B8C8]"
            >
              Max Ex-Showroom Starting Price
            </label>
            <select
              id="finder-budget"
              value={budgetMax}
              onChange={(e) => setBudgetMax(e.target.value)}
              className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-xs text-[#F4FAFF]"
            >
              <option value="all">Any Budget</option>
              <option value="150000">Up to ₹1.50 Lakh</option>
              <option value="350000">Up to ₹3.50 Lakh</option>
              <option value="1000000">Up to ₹10.00 Lakh</option>
              <option value="1500000">Up to ₹15.00 Lakh</option>
              <option value="2500000">Up to ₹25.00 Lakh</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="finder-fuel"
              className="mb-1 block text-[11px] font-semibold text-[#A5B8C8]"
            >
              Fuel / Powertrain
            </label>
            <select
              id="finder-fuel"
              value={fuelFilter}
              onChange={(e) => setFuelFilter(e.target.value)}
              className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-xs text-[#F4FAFF]"
            >
              <option value="all">All Powertrains</option>
              <option value="petrol">Petrol</option>
              <option value="diesel">Diesel</option>
              <option value="electric">Electric (EV)</option>
              <option value="hybrid">Strong Hybrid</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="finder-transmission"
              className="mb-1 block text-[11px] font-semibold text-[#A5B8C8]"
            >
              Transmission
            </label>
            <select
              id="finder-transmission"
              value={transmissionFilter}
              onChange={(e) => setTransmissionFilter(e.target.value)}
              className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-xs text-[#F4FAFF]"
            >
              <option value="all">Any Transmission</option>
              <option value="manual">Manual Gearbox</option>
              <option value="automatic">Automatic / CVT / AMT / Direct</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="finder-body"
              className="mb-1 block text-[11px] font-semibold text-[#A5B8C8]"
            >
              Vehicle Type
            </label>
            <select
              id="finder-body"
              value={bodyTypeFilter}
              onChange={(e) => setBodyTypeFilter(e.target.value)}
              className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-xs text-[#F4FAFF]"
            >
              <option value="all">All Vehicle Types</option>
              {bodyTypes.map((bt) => (
                <option key={bt} value={bt}>
                  {bt}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="finder-seating"
              className="mb-1 block text-[11px] font-semibold text-[#A5B8C8]"
            >
              Seating Capacity
            </label>
            <select
              id="finder-seating"
              value={seatingFilter}
              onChange={(e) => setSeatingFilter(e.target.value)}
              className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-xs text-[#F4FAFF]"
            >
              <option value="all">Any Seating</option>
              <option value="2">Two-Wheeler (2 Riders)</option>
              <option value="5">5+ Seater Cars &amp; SUVs</option>
              <option value="7">7-Seater Capable</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="finder-efficiency"
              className="mb-1 block text-[11px] font-semibold text-[#A5B8C8]"
            >
              Min Claimed Mileage / Range
            </label>
            <select
              id="finder-efficiency"
              value={minEfficiency}
              onChange={(e) => setMinEfficiency(e.target.value)}
              className="w-full rounded-xl border border-white/16 bg-[#0C1C2A] px-3 py-2 text-xs text-[#F4FAFF]"
            >
              <option value="0">No Minimum</option>
              <option value="20">20+ km/l or km</option>
              <option value="35">35+ km/l or km</option>
              <option value="120">120+ km (EV / Scooter Range)</option>
              <option value="300">300+ km (EV Car / Bike Range)</option>
            </select>
          </div>
        </div>
      </section>

      <VehicleGrid vehicles={filteredVehicles} />
    </div>
  );
}

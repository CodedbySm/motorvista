"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { GitCompareArrows, Plus, Trash2 } from "lucide-react";
import {
  ALL_VEHICLES,
  getCategoryLabel,
  getCompatibleComparisonVehicles,
  getVehicleBySlug,
} from "@/data/vehicles";
import type { VehicleRecord } from "@/data/types";
import { useComparison } from "@/context/ComparisonContext";
import { formatINRRange } from "@/lib/security";

interface CompareRow {
  label: string;
  getValue: (v: VehicleRecord) => string;
}

function getComparisonRows(vehicles: VehicleRecord[]): CompareRow[] {
  const baseRows: CompareRow[] = [
    { label: "Brand", getValue: (v) => v.brandName },
    { label: "Category", getValue: (v) => getCategoryLabel(v.category) },
    { label: "Body Type", getValue: (v) => v.bodyType },
    {
      label: "Ref. Ex-Showroom (India)",
      getValue: (v) =>
        v.priceMinINR
          ? formatINRRange(v.priceMinINR, v.priceMaxINR ?? undefined)
          : "Verify with dealer",
    },
    { label: "Claimed Mileage / Range", getValue: (v) => v.claimedEfficiencyValue },
    { label: "Tested Mileage / Range", getValue: (v) => v.testedEfficiencyValue },
    { label: "Model Year / Launch", getValue: (v) => `MY ${v.modelYear} (${v.launchDate})` },
  ];

  const allCarsOrHybrid = vehicles.every(
    (v) =>
      v.category === "cars" ||
      v.category === "hybrid-vehicles" ||
      v.category === "electric-cars"
  );
  const allBikes = vehicles.every(
    (v) => v.category === "bikes" || v.category === "electric-bikes"
  );
  const allScooters = vehicles.every((v) => v.category === "scooters");
  const allEVs = vehicles.every(
    (v) => v.category === "electric-cars" || v.category === "electric-bikes"
  );

  if (allEVs) {
    return [
      ...baseRows,
      {
        label: "Battery Capacity",
        getValue: (v) =>
          v.category === "electric-cars" || v.category === "electric-bikes"
            ? v.specs.batteryCapacity
            : "—",
      },
      {
        label: "Motor Power",
        getValue: (v) =>
          v.category === "electric-cars" || v.category === "electric-bikes"
            ? v.specs.motorPower
            : "—",
      },
      {
        label: "Charging Time",
        getValue: (v) =>
          v.category === "electric-cars" || v.category === "electric-bikes"
            ? v.specs.chargingTime
            : "—",
      },
      {
        label: "Charging Connector",
        getValue: (v) =>
          v.category === "electric-cars" || v.category === "electric-bikes"
            ? v.specs.chargingConnector
            : "—",
      },
      {
        label: "Safety Features",
        getValue: (v) =>
          v.category === "electric-cars" || v.category === "electric-bikes"
            ? v.specs.safetyFeatures
            : "—",
      },
      {
        label: "Battery Warranty",
        getValue: (v) =>
          v.category === "electric-cars" || v.category === "electric-bikes"
            ? v.specs.batteryWarranty
            : "—",
      },
    ];
  }

  if (allCarsOrHybrid) {
    return [
      ...baseRows,
      {
        label: "Engine / Powertrain",
        getValue: (v) => {
          if (v.category === "cars") return v.specs.engine;
          if (v.category === "hybrid-vehicles")
            return `${v.specs.hybridType} · ${v.specs.engine}`;
          if (v.category === "electric-cars") return v.specs.batteryCapacity;
          return "—";
        },
      },
      {
        label: "Power Output",
        getValue: (v) => {
          if (v.category === "cars") return v.specs.power;
          if (v.category === "hybrid-vehicles") return v.specs.combinedPower;
          if (v.category === "electric-cars") return v.specs.motorPower;
          return "—";
        },
      },
      {
        label: "Transmission",
        getValue: (v) => {
          if (v.category === "cars") return v.specs.transmission;
          if (v.category === "hybrid-vehicles") return v.specs.transmission;
          if (v.category === "electric-cars") return "Single-Speed Automatic";
          return "—";
        },
      },
      {
        label: "Seating Capacity",
        getValue: (v) => {
          if (v.category === "cars") return `${v.specs.seatingCapacity} Persons`;
          if (v.category === "hybrid-vehicles")
            return `${v.specs.seatingCapacity} Persons`;
          if (v.category === "electric-cars" && v.specs.seatingCapacity)
            return `${v.specs.seatingCapacity} Persons`;
          return "—";
        },
      },
      {
        label: "Safety & Crash Features",
        getValue: (v) => {
          if (v.category === "cars")
            return `${v.specs.airbags} · ${v.specs.safetyFeatures}`;
          if (v.category === "hybrid-vehicles") return v.specs.safetyFeatures;
          if (v.category === "electric-cars") return v.specs.safetyFeatures;
          return "—";
        },
      },
      {
        label: "Warranty",
        getValue: (v) => {
          if (v.category === "cars") return v.specs.warranty;
          if (v.category === "hybrid-vehicles") return v.specs.warranty;
          if (v.category === "electric-cars")
            return `${v.specs.vehicleWarranty} | Battery: ${v.specs.batteryWarranty}`;
          return "—";
        },
      },
    ];
  }

  if (allBikes) {
    return [
      ...baseRows,
      {
        label: "Engine / Battery",
        getValue: (v) => {
          if (v.category === "bikes")
            return `${v.specs.engineDisplacement} (${v.specs.engineType})`;
          if (v.category === "electric-bikes") return v.specs.batteryCapacity;
          return "—";
        },
      },
      {
        label: "Power Output",
        getValue: (v) => {
          if (v.category === "bikes") return v.specs.power;
          if (v.category === "electric-bikes") return v.specs.motorPower;
          return "—";
        },
      },
      {
        label: "Transmission",
        getValue: (v) =>
          v.category === "bikes"
            ? v.specs.transmission
            : "Direct Drive (No Gears)",
      },
      {
        label: "Safety Features",
        getValue: (v) => {
          if (v.category === "bikes" || v.category === "electric-bikes")
            return v.specs.safetyFeatures;
          return "—";
        },
      },
    ];
  }

  if (allScooters) {
    return [
      ...baseRows,
      {
        label: "Powertrain",
        getValue: (v) => (v.category === "scooters" ? v.specs.powertrainType : "—"),
      },
      {
        label: "Engine / Motor",
        getValue: (v) => (v.category === "scooters" ? v.specs.engineOrMotor : "—"),
      },
      {
        label: "Storage",
        getValue: (v) => (v.category === "scooters" ? v.specs.storage : "—"),
      },
      {
        label: "Kerb Weight",
        getValue: (v) => (v.category === "scooters" ? v.specs.weight : "—"),
      },
      {
        label: "Brakes",
        getValue: (v) => (v.category === "scooters" ? v.specs.brakes : "—"),
      },
      {
        label: "Warranty",
        getValue: (v) => (v.category === "scooters" ? v.specs.warranty : "—"),
      },
    ];
  }

  return baseRows;
}

export function ComparisonTool() {
  const searchParams = useSearchParams();
  const {
    compareIds,
    replaceCompareIds,
    removeFromCompare,
    clearCompare,
  } = useComparison();
  const [pickerValue, setPickerValue] = useState("");
  const [onlyDifferences, setOnlyDifferences] = useState(false);

  // Sync URL ?v=slug1,slug2,slug3 on mount if provided
  useEffect(() => {
    const param = searchParams.get("v");
    if (!param) return;
    const requested = param
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean)
      .map((slug) => getVehicleBySlug(slug)?.id)
      .filter((id): id is string => Boolean(id));
    if (requested.length > 0) {
      replaceCompareIds(requested);
    }
  }, [searchParams, replaceCompareIds]);

  const selectedVehicles = useMemo(
    () =>
      compareIds
        .map((id) => getVehicleBySlug(id))
        .filter((v): v is VehicleRecord => Boolean(v)),
    [compareIds]
  );

  const compatibleOptions = useMemo(() => {
    if (selectedVehicles.length === 0) return ALL_VEHICLES;
    const compatible = getCompatibleComparisonVehicles(selectedVehicles[0]);
    return compatible.filter((c) => !compareIds.includes(c.id));
  }, [selectedVehicles, compareIds]);

  const handleAddVehicle = (id: string) => {
    if (!id || compareIds.includes(id)) return;
    if (selectedVehicles.length >= 3) {
      replaceCompareIds([...compareIds.slice(0, 2), id]);
    } else {
      replaceCompareIds([...compareIds, id]);
    }
    setPickerValue("");
  };

  const rows = useMemo(
    () => getComparisonRows(selectedVehicles),
    [selectedVehicles]
  );

  const filteredRows = useMemo(() => {
    if (!onlyDifferences || selectedVehicles.length < 2) return rows;
    return rows.filter((row) => {
      const vals = selectedVehicles.map((v) => row.getValue(v));
      return new Set(vals).size > 1;
    });
  }, [onlyDifferences, rows, selectedVehicles]);

  return (
    <div className="space-y-6">
      {/* Controls Panel */}
      <div className="waterglass-panel rounded-2xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
              Compare 2 or 3 Compatible Vehicles
            </h2>
            <p className="text-xs text-[#A5B8C8]">
              MotorVista filters additions to compatible categories (Car/Hybrid/EV, Bike vs Bike, Scooter vs Scooter) and avoids artificial &ldquo;overall winner&rdquo; verdicts.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#F4FAFF]">
              <input
                type="checkbox"
                checked={onlyDifferences}
                onChange={(e) => setOnlyDifferences(e.target.checked)}
                className="h-4 w-4 accent-[#67DCEB]"
              />
              Highlight differences only
            </label>
            {selectedVehicles.length > 0 ? (
              <button
                type="button"
                onClick={clearCompare}
                className="rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#A5B8C8] hover:text-[#F4FAFF]"
              >
                Clear All
              </button>
            ) : null}
          </div>
        </div>

        {/* Add Vehicle Picker */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <label htmlFor="compare-vehicle-select" className="sr-only">
            Select a vehicle to add to comparison
          </label>
          <select
            id="compare-vehicle-select"
            value={pickerValue}
            onChange={(e) => handleAddVehicle(e.target.value)}
            disabled={selectedVehicles.length >= 3 || compatibleOptions.length === 0}
            className="flex-1 rounded-xl border border-white/16 bg-[#0C1C2A] px-3.5 py-2.5 text-sm text-[#F4FAFF] disabled:opacity-50"
          >
            <option value="">
              {selectedVehicles.length >= 3
                ? "Maximum 3 vehicles selected (remove one to replace)"
                : selectedVehicles.length === 0
                  ? "Select first vehicle (Car, Bike, Scooter, EV, or Hybrid)..."
                  : `Add compatible vehicle (${compatibleOptions.length} options)...`}
            </option>
            {compatibleOptions.map((v) => (
              <option key={v.id} value={v.id}>
                {v.name} ({getCategoryLabel(v.category)})
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => replaceCompareIds(["maruti-suzuki-swift", "tata-nexon"])}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#67DCEB]/35 bg-[#67DCEB]/10 px-3.5 py-2.5 text-xs font-semibold text-[#67DCEB] hover:bg-[#67DCEB]/20"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Load Swift vs Nexon
          </button>
          <button
            type="button"
            onClick={() => replaceCompareIds(["tata-nexon-ev", "mg-windsor-ev"])}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#38CDBB]/35 bg-[#38CDBB]/10 px-3.5 py-2.5 text-xs font-semibold text-[#38CDBB] hover:bg-[#38CDBB]/20"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Load Nexon.ev vs Windsor EV
          </button>
        </div>
      </div>

      {/* Comparison Matrix */}
      {selectedVehicles.length === 0 ? (
        <div className="waterglass-deep rounded-2xl p-10 text-center space-y-3">
          <GitCompareArrows
            className="mx-auto h-10 w-10 text-[#67DCEB]"
            aria-hidden="true"
          />
          <h3 className="font-display text-lg font-bold text-[#F4FAFF]">
            No Vehicles Selected Yet
          </h3>
          <p className="mx-auto max-w-md text-sm text-[#A5B8C8]">
            Pick up to 3 compatible vehicles above or click &ldquo;Compare&rdquo; on any
            vehicle card across the site to inspect specs side by side.
          </p>
        </div>
      ) : (
        <div className="mv-table-wrapper">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/14">
                <th
                  scope="col"
                  className="w-48 px-4 py-4 text-xs font-bold tracking-wider text-[#67DCEB] uppercase align-top"
                >
                  Specification
                </th>
                {selectedVehicles.map((v) => (
                  <th key={v.id} scope="col" className="px-4 py-4 align-top">
                    <div className="space-y-2.5">
                      <div className="relative h-28 w-full overflow-hidden rounded-xl bg-[#07121C]">
                        <Image
                          src={v.image}
                          alt={v.name}
                          fill
                          sizes="260px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-[10px] font-semibold text-[#38CDBB] uppercase">
                            {v.brandName}
                          </p>
                          <Link
                            href={`/vehicles/${v.slug}`}
                            className="font-display text-sm font-bold text-[#F4FAFF] hover:text-[#67DCEB]"
                          >
                            {v.name}
                          </Link>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCompare(v.id)}
                          aria-label={`Remove ${v.name} from comparison`}
                          className="rounded-lg border border-white/12 p-1.5 text-[#A5B8C8] hover:border-red-400/40 hover:text-red-300"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredRows.map((row) => {
                const values = selectedVehicles.map((v) => row.getValue(v));
                const differs =
                  selectedVehicles.length > 1 && new Set(values).size > 1;
                return (
                  <tr
                    key={row.label}
                    className={`border-b border-white/8 last:border-b-0 ${
                      differs ? "bg-[#67DCEB]/[0.03]" : ""
                    }`}
                  >
                    <th
                      scope="row"
                      className="px-4 py-3 text-xs font-semibold text-[#A5B8C8] align-top"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        {row.label}
                        {differs ? (
                          <span
                            className="h-1.5 w-1.5 rounded-full bg-[#67DCEB]"
                            title="Values differ"
                          />
                        ) : null}
                      </span>
                    </th>
                    {selectedVehicles.map((v) => (
                      <td
                        key={`${row.label}-${v.id}`}
                        className="px-4 py-3 text-xs leading-relaxed text-[#F4FAFF] align-top"
                      >
                        {row.getValue(v)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

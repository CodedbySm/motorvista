import { CARS } from "./cars";
import { BIKES } from "./bikes";
import { SCOOTERS } from "./scooters";
import { ELECTRIC_VEHICLES } from "./electricVehicles";
import { HYBRID_VEHICLES } from "./hybridVehicles";
import type { VehicleCategorySlug, VehicleRecord } from "./types";

export const ALL_VEHICLES: VehicleRecord[] = [
  ...CARS,
  ...BIKES,
  ...SCOOTERS,
  ...ELECTRIC_VEHICLES,
  ...HYBRID_VEHICLES,
];

export function getVehicleBySlug(slug: string): VehicleRecord | undefined {
  return ALL_VEHICLES.find((v) => v.slug === slug || v.id === slug);
}

export function getVehiclesByCategory(slug: string): VehicleRecord[] {
  if (slug === "electric-vehicles") {
    return [
      ...ELECTRIC_VEHICLES,
      ...SCOOTERS.filter((s) => s.powertrainKind === "Electric"),
    ];
  }
  return ALL_VEHICLES.filter((v) => v.category === (slug as VehicleCategorySlug));
}

export function getTrendingVehicles(): VehicleRecord[] {
  return ALL_VEHICLES.filter((v) => v.trending);
}

export function getCompatibleComparisonVehicles(
  baseVehicle: VehicleRecord
): VehicleRecord[] {
  return ALL_VEHICLES.filter((candidate) => {
    if (candidate.id === baseVehicle.id) return false;
    if (candidate.compareGroup === baseVehicle.compareGroup) return true;
    // Allow cross-comparing Hybrid SUVs/Sedans with Cars or Electric Cars where relevant
    if (
      (baseVehicle.compareGroup === "car" &&
        (candidate.compareGroup === "hybrid" ||
          candidate.category === "electric-cars")) ||
      (baseVehicle.compareGroup === "hybrid" &&
        (candidate.compareGroup === "car" ||
          candidate.category === "electric-cars"))
    ) {
      return true;
    }
    return false;
  });
}

export function getCategoryLabel(slug: VehicleCategorySlug): string {
  switch (slug) {
    case "cars":
      return "Car";
    case "bikes":
      return "Bike";
    case "scooters":
      return "Scooter";
    case "electric-cars":
      return "Electric Car";
    case "electric-bikes":
      return "Electric Bike";
    case "hybrid-vehicles":
      return "Hybrid Vehicle";
  }
}

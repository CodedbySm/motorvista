import React from "react";
import type { VehicleRecord } from "@/data/types";
import { VehicleCard } from "@/components/VehicleCard";

export function VehicleGrid({
  vehicles,
  emptyMessage = "No vehicles matched your current filter criteria.",
}: {
  vehicles: VehicleRecord[];
  emptyMessage?: string;
}) {
  if (vehicles.length === 0) {
    return (
      <div className="waterglass-deep rounded-2xl p-8 text-center">
        <p className="font-display text-base font-semibold text-[#F4FAFF]">
          No Matching Vehicles
        </p>
        <p className="mt-1 text-sm text-[#A5B8C8]">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {vehicles.map((vehicle) => (
        <VehicleCard key={vehicle.id} vehicle={vehicle} />
      ))}
    </div>
  );
}

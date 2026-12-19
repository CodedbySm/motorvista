"use client";

import React, { useState } from "react";
import { PriceExplorer } from "@/components/PriceExplorer";
import { OwnershipCalculator } from "@/components/OwnershipCalculator";

export function PriceAndCostClient() {
  const [presetPrice, setPresetPrice] = useState<number | undefined>(undefined);
  const [presetMode, setPresetMode] = useState<"ice" | "ev" | undefined>(undefined);

  return (
    <div className="space-y-8">
      <PriceExplorer
        onSelectVehiclePrice={(priceINR, isEV) => {
          setPresetPrice(priceINR);
          setPresetMode(isEV ? "ev" : "ice");
          document
            .getElementById("ownership-calculator")
            ?.scrollIntoView({ behavior: "smooth" });
        }}
      />
      <OwnershipCalculator
        key={`${presetPrice ?? "default"}-${presetMode ?? "ice"}`}
        presetPriceINR={presetPrice}
        presetMode={presetMode}
      />
    </div>
  );
}

import React from "react";
import { AdSlot } from "@/components/AdSlot";

export function NativeBannerAd({
  placementId,
  className = "",
}: {
  placementId: string;
  className?: string;
}) {
  return (
    <div className={`w-full ${className}`}>
      <AdSlot placementId={placementId} />
    </div>
  );
}

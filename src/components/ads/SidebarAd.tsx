import React from "react";
import { AdSlot } from "@/components/ads/AdSlot";

export function SidebarAd({
  primaryPlacementId,
  secondaryPlacementId,
  className = "",
}: {
  primaryPlacementId: string;
  secondaryPlacementId?: string;
  className?: string;
}) {
  return (
    <div
      className={`hidden lg:flex lg:flex-col lg:items-center lg:gap-6 ${className}`}
    >
      <AdSlot placementId={primaryPlacementId} />
      {secondaryPlacementId ? (
        <AdSlot placementId={secondaryPlacementId} />
      ) : null}
    </div>
  );
}

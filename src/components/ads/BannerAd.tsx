import React from "react";
import { AdSlot } from "@/components/ads/AdSlot";

interface BannerAdProps {
  desktopPlacementId?: string;
  mobilePlacementId?: string;
  className?: string;
}

export function BannerAd({
  desktopPlacementId,
  mobilePlacementId,
  className = "",
}: BannerAdProps) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 ${className}`}>
      {desktopPlacementId ? <AdSlot placementId={desktopPlacementId} /> : null}
      {mobilePlacementId ? <AdSlot placementId={mobilePlacementId} /> : null}
    </div>
  );
}

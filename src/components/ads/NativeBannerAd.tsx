"use client";

import React, { useEffect, useRef, useState } from "react";
import { getUnitForPlacement, isPlacementActive } from "@/config/adsterra";
import {
  acquirePublisherKey,
  releasePublisherKey,
} from "@/components/ads/bannerQueue";
import { useAdRuntime } from "@/components/ads/useAdRuntime";
import type { AdLoadState } from "@/components/ads/AdSlot";

export function NativeBannerAd({
  placementId,
  className = "",
}: {
  placementId: string;
  className?: string;
}) {
  const resolved = getUnitForPlacement(placementId);
  const active = isPlacementActive(placementId);
  const { mode, consented, canLoadLiveScripts } = useAdRuntime();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [liveState, setLiveState] = useState<AdLoadState>("idle");

  useEffect(() => {
    if (!active || !resolved || !canLoadLiveScripts) return;
    const { unit } = resolved;
    const containerId = unit.containerId;
    if (!containerId) return;

    const host = wrapperRef.current;
    const targetContainer = document.getElementById(containerId);
    if (!host || !targetContainer) return;

    if (!acquirePublisherKey(unit.publisherKey)) {
      return;
    }

    let mounted = true;
    Promise.resolve().then(() => {
      if (mounted) setLiveState("loading");
    });

    const script = document.createElement("script");
    script.async = true;
    script.src = unit.scriptSrc;
    script.setAttribute("fetchpriority", "high");
    script.setAttribute("data-cfasync", "false");

    script.onload = () => {
      if (mounted) setLiveState("loaded");
    };
    script.onerror = () => {
      if (mounted) setLiveState("error");
    };

    // Container #container-1b246817c93f0bf6bdd4212a5fc8505f is already rendered in DOM before script executes
    host.appendChild(script);

    return () => {
      mounted = false;
      releasePublisherKey(unit.publisherKey);
      script.remove();
      targetContainer.innerHTML = "";
    };
  }, [active, resolved, canLoadLiveScripts]);

  if (!active || !resolved) {
    return null;
  }

  const { placement, unit } = resolved;
  const containerId =
    unit.containerId || "container-1b246817c93f0bf6bdd4212a5fc8505f";

  const derivedState: AdLoadState =
    mode === "preview"
      ? "preview"
      : !consented
        ? "awaiting-consent"
        : liveState;

  return (
    <aside
      aria-label={`Advertisement: ${placement.label}`}
      data-ad-placement={placement.id}
      data-ad-format="native-banner"
      data-ad-key={unit.publisherKey}
      data-ad-container={containerId}
      data-ad-mode={mode}
      data-ad-state={derivedState}
      className={`w-full ${className}`}
    >
      <div className="mb-1 flex items-center justify-between text-[10px] tracking-wider text-[#A5B8C8]/80 uppercase">
        <span>Advertisement · Native Sponsored Content</span>
        {mode === "preview" ? (
          <span className="font-mono text-[#67DCEB]">Dev Preview</span>
        ) : null}
      </div>

      <div
        ref={wrapperRef}
        className="waterglass-ad min-h-[128px] w-full overflow-hidden rounded-2xl p-4"
      >
        {mode === "preview" ? (
          <div className="flex min-h-[96px] flex-col items-center justify-center gap-1 text-center select-none">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full border border-[#67DCEB]/40 bg-[#67DCEB]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#67DCEB] uppercase">
                Native Banner
              </span>
              <span className="font-mono text-[11px] text-[#F4FAFF]">
                Responsive Fluid Container
              </span>
            </div>
            <p className="text-xs font-medium text-[#F4FAFF]/90">
              {placement.label}
            </p>
            <p className="font-mono text-[10px] text-[#A5B8C8]/85">
              Key: {unit.publisherKey} · Container: #{containerId}
            </p>
          </div>
        ) : !consented ? (
          <div className="flex min-h-[96px] items-center justify-center text-center text-xs text-[#A5B8C8]">
            Reserved Native Advertisement area (waiting for cookie consent)
          </div>
        ) : (
          <div id={containerId} className="w-full" />
        )}
      </div>
    </aside>
  );
}

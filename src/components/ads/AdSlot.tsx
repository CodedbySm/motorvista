"use client";

import React, { useEffect, useRef, useState } from "react";
import { getUnitForPlacement, isPlacementActive } from "@/config/adsterra";
import {
  acquirePublisherKey,
  enqueueAdsterraBanner,
  releasePublisherKey,
} from "@/components/ads/bannerQueue";
import { useAdRuntime } from "@/components/ads/useAdRuntime";

export type AdLoadState =
  | "idle"
  | "preview"
  | "awaiting-consent"
  | "loading"
  | "loaded"
  | "error"
  | "hidden";

interface AdSlotProps {
  placementId: string;
  className?: string;
}

export function AdSlot({ placementId, className = "" }: AdSlotProps) {
  const resolved = getUnitForPlacement(placementId);
  const active = isPlacementActive(placementId);
  const { mode, consented, canLoadLiveScripts } = useAdRuntime();
  const slotContainerRef = useRef<HTMLDivElement>(null);
  const [liveState, setLiveState] = useState<AdLoadState>("idle");

  useEffect(() => {
    if (!active || !resolved || !canLoadLiveScripts) return;
    const { unit } = resolved;
    if (!unit.width || !unit.height) return;

    const host = slotContainerRef.current;
    if (!host) return;

    // Do not inject scripts into hidden responsive containers
    if (host.offsetParent === null) {
      return;
    }

    // Prevent simultaneous duplicate zone execution on the same page
    if (!acquirePublisherKey(unit.publisherKey)) {
      return;
    }

    const controller = new AbortController();
    let mounted = true;

    Promise.resolve().then(() => {
      if (mounted) setLiveState("loading");
    });

    enqueueAdsterraBanner({
      container: host,
      key: unit.publisherKey,
      width: unit.width,
      height: unit.height,
      scriptSrc: unit.scriptSrc,
      signal: controller.signal,
    }).then((result) => {
      if (!mounted) return;
      if (result === "loaded") setLiveState("loaded");
      else if (result === "error") setLiveState("error");
    });

    return () => {
      mounted = false;
      controller.abort();
      releasePublisherKey(unit.publisherKey);
      host.innerHTML = "";
    };
  }, [active, resolved, canLoadLiveScripts]);

  if (!active || !resolved) {
    return null;
  }

  const { placement, unit } = resolved;

  const visibilityClass =
    placement.visibility === "desktop"
      ? "hidden lg:flex"
      : placement.visibility === "tablet-desktop"
        ? "hidden md:flex"
        : placement.visibility === "mobile"
          ? "flex lg:hidden"
          : "flex";

  const widthPx = placement.width ?? 320;
  const heightPx = placement.height ?? 90;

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
      data-ad-format={placement.format}
      data-ad-key={unit.publisherKey}
      data-ad-mode={mode}
      data-ad-state={derivedState}
      className={`${visibilityClass} flex-col items-center justify-center ${className}`}
    >
      <div className="mb-1 flex items-center justify-center gap-2 text-[10px] tracking-wider text-[#A5B8C8]/80 uppercase">
        <span>Advertisement</span>
        {mode === "preview" ? (
          <span className="font-mono text-[#67DCEB]">· Dev Preview</span>
        ) : null}
      </div>

      <div
        className="waterglass-ad relative flex items-center justify-center overflow-hidden rounded-xl"
        style={{
          width: `${widthPx}px`,
          maxWidth: "100%",
          minHeight: `${heightPx}px`,
          height: mode === "preview" ? `${heightPx}px` : undefined,
        }}
      >
        {mode === "preview" ? (
          <div className="flex flex-col items-center justify-center gap-0.5 px-3 py-1.5 text-center select-none">
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              <span className="rounded-full border border-[#67DCEB]/40 bg-[#67DCEB]/15 px-2 py-0.5 text-[10px] font-semibold text-[#67DCEB] uppercase">
                {placement.format}
              </span>
              <span className="font-mono text-[10px] text-[#F4FAFF]">
                {widthPx}×{heightPx}
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#F4FAFF]/90 truncate max-w-full">
              {placement.label}
            </p>
            <p className="font-mono text-[9px] text-[#A5B8C8]/80 truncate max-w-full">
              Key: {unit.publisherKey}
            </p>
          </div>
        ) : !consented ? (
          <div className="px-3 py-2 text-center text-[11px] text-[#A5B8C8]">
            Reserved {widthPx}×{heightPx} ad space (waiting for cookie consent)
          </div>
        ) : (
          <div
            ref={slotContainerRef}
            className="flex min-h-full w-full items-center justify-center overflow-hidden"
            style={{ minHeight: `${heightPx}px` }}
          />
        )}

        {mode === "production" && consented && liveState === "error" ? (
          <div className="px-3 py-2 text-center text-[11px] text-[#A5B8C8]">
            Advertisement unavailable
          </div>
        ) : null}
      </div>
    </aside>
  );
}

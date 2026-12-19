"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  adsterraConfig,
  isLiveAdReady,
  type AdPlacementConfig,
} from "@/config/adsterra";

const CONSENT_KEY = "motorvista_ad_consent_v1";

export function useAdConsent(): boolean {
  const [consented, setConsented] = useState(false);

  useEffect(() => {
    const readConsent = () => {
      if (!adsterraConfig.respectConsent) {
        setConsented(true);
        return;
      }
      try {
        const val = window.localStorage.getItem(CONSENT_KEY);
        setConsented(val === "granted");
      } catch {
        setConsented(false);
      }
    };

    readConsent();
    const handleStorage = () => readConsent();
    window.addEventListener("mv-consent-updated", handleStorage);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener("mv-consent-updated", handleStorage);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  return consented;
}

interface AdSlotProps {
  placementId: string;
  className?: string;
}

export function AdSlot({ placementId, className = "" }: AdSlotProps) {
  const placement: AdPlacementConfig | undefined =
    adsterraConfig.placements[placementId];
  const containerRef = useRef<HTMLDivElement>(null);
  const hasConsent = useAdConsent();

  const liveReady = Boolean(placement && isLiveAdReady(placement) && hasConsent);

  useEffect(() => {
    if (!liveReady || !placement || !containerRef.current) return;

    const host = containerRef.current;
    host.innerHTML = "";

    if (placement.containerId) {
      const target = document.createElement("div");
      target.id = placement.containerId;
      host.appendChild(target);
    }

    const script = document.createElement("script");
    script.src = placement.scriptSrc;
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    host.appendChild(script);

    return () => {
      host.innerHTML = "";
    };
  }, [liveReady, placement]);

  if (!adsterraConfig.masterEnabled || !placement || !placement.enabled) {
    return null;
  }

  // Never render live ad scripts when previewMode is on or codes are missing
  if (!adsterraConfig.previewMode && !liveReady) {
    return null;
  }

  const visibilityClass =
    placement.visibility === "desktop"
      ? "hidden lg:flex"
      : placement.visibility === "mobile"
        ? "flex lg:hidden"
        : "flex";

  const isNative = placement.format === "native-banner";

  const styleDimensions: React.CSSProperties = isNative
    ? { minHeight: "128px", width: "100%" }
    : {
        width: placement.width ? `${placement.width}px` : "100%",
        maxWidth: "100%",
        minHeight: placement.height ? `${placement.height}px` : "90px",
      };

  return (
    <aside
      aria-label={`Advertisement: ${placement.label}`}
      className={`${visibilityClass} flex-col items-center justify-center ${className}`}
    >
      <div
        className="waterglass-ad relative flex flex-col items-center justify-center overflow-hidden rounded-xl px-3 py-2 text-center"
        style={styleDimensions}
      >
        {liveReady ? (
          <div
            ref={containerRef}
            className="flex h-full w-full items-center justify-center"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-1 select-none">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full border border-[#67DCEB]/35 bg-[#67DCEB]/12 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#67DCEB] uppercase">
                Advertisement
              </span>
              <span className="font-mono text-[11px] text-[#A5B8C8]">
                {placement.format.toUpperCase()}
                {placement.width && placement.height
                  ? ` (${placement.width}×${placement.height})`
                  : " (Responsive)"}
              </span>
            </div>
            <p className="text-xs font-medium text-[#F4FAFF]/85">
              {placement.label}
            </p>
            <p className="font-mono text-[10px] text-[#A5B8C8]/75">
              Slot: {placement.id} · Reserved MotorVista Adsterra Space
            </p>
          </div>
        )}
      </div>
    </aside>
  );
}

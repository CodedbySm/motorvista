"use client";

import { useEffect } from "react";
import { getUnitForPlacement, isPlacementActive } from "@/config/adsterra";
import { useAdRuntime } from "@/components/ads/useAdRuntime";

const POPUNDER_SCRIPT_ID = "mv-adsterra-popunder-global";

export function PopunderIntegration() {
  const active = isPlacementActive("mv-global-popunder");
  const resolved = getUnitForPlacement("mv-global-popunder");
  const { canLoadLiveScripts } = useAdRuntime();

  useEffect(() => {
    if (!active || !resolved || !canLoadLiveScripts) return;
    const { unit } = resolved;

    if (
      document.getElementById(POPUNDER_SCRIPT_ID) ||
      document.head.querySelector(`script[src="${unit.scriptSrc}"]`)
    ) {
      return;
    }

    const script = document.createElement("script");
    script.id = POPUNDER_SCRIPT_ID;
    script.src = unit.scriptSrc;
    script.setAttribute("data-cfasync", "false");
    document.head.appendChild(script);
  }, [active, resolved, canLoadLiveScripts]);

  return null;
}

"use client";

import { useEffect } from "react";
import { getUnitForPlacement, isPlacementActive } from "@/config/adsterra";
import { useAdRuntime } from "@/components/ads/useAdRuntime";

const SOCIAL_BAR_SCRIPT_ID = "mv-adsterra-social-bar-global";

export function SocialBarIntegration() {
  const active = isPlacementActive("mv-global-social-bar");
  const resolved = getUnitForPlacement("mv-global-social-bar");
  const { canLoadLiveScripts } = useAdRuntime();

  useEffect(() => {
    if (!active || !resolved || !canLoadLiveScripts) return;
    const { unit } = resolved;

    if (
      document.getElementById(SOCIAL_BAR_SCRIPT_ID) ||
      document.body.querySelector(`script[src="${unit.scriptSrc}"]`)
    ) {
      return;
    }

    const script = document.createElement("script");
    script.id = SOCIAL_BAR_SCRIPT_ID;
    script.src = unit.scriptSrc;
    script.setAttribute("data-cfasync", "false");
    document.body.appendChild(script);
  }, [active, resolved, canLoadLiveScripts]);

  return null;
}

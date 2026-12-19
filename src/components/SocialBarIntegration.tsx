"use client";

import { useEffect } from "react";
import { adsterraConfig, isLiveAdReady } from "@/config/adsterra";
import { useAdConsent } from "@/components/AdSlot";

export function SocialBarIntegration() {
  const hasConsent = useAdConsent();
  const placement = adsterraConfig.placements["mv-global-social-bar"];
  const active = Boolean(placement && isLiveAdReady(placement) && hasConsent);

  useEffect(() => {
    if (!active || !placement) return;
    const id = "mv-adsterra-social-bar-script";
    if (document.getElementById(id)) return;

    const script = document.createElement("script");
    script.id = id;
    script.src = placement.scriptSrc;
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    document.body.appendChild(script);

    return () => {
      document.getElementById(id)?.remove();
    };
  }, [active, placement]);

  return null;
}

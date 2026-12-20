"use client";

import { useSyncExternalStore } from "react";
import { adsterraConfig, isProductionHostname } from "@/config/adsterra";

const CONSENT_KEY = "motorvista_ad_consent_v2";

function subscribeNoop() {
  return () => {};
}

function getHostnameSnapshot(): string {
  return typeof window !== "undefined" ? window.location.hostname : "";
}

function getEmptyStringSnapshot(): string {
  return "";
}

function subscribeConsent(callback: () => void) {
  window.addEventListener("mv-consent-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("mv-consent-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getConsentSnapshot(): boolean {
  if (!adsterraConfig.respectConsent) return true;
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    if (adsterraConfig.requireExplicitOptIn) {
      return stored === "granted";
    }
    return stored !== "essential-only";
  } catch {
    return !adsterraConfig.requireExplicitOptIn;
  }
}

function getServerConsentSnapshot(): boolean {
  return !adsterraConfig.respectConsent || !adsterraConfig.requireExplicitOptIn;
}

export function useAdRuntime() {
  const hostname = useSyncExternalStore(
    subscribeNoop,
    getHostnameSnapshot,
    getEmptyStringSnapshot
  );
  const consented = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getServerConsentSnapshot
  );

  const isClient = hostname.length > 0;
  const isProdHost = isClient && isProductionHostname(hostname);
  const isProductionMode =
    isProdHost && !adsterraConfig.developmentPreview;

  return {
    isClient,
    hostname,
    consented,
    mode: isProductionMode ? ("production" as const) : ("preview" as const),
    canLoadLiveScripts: isProductionMode && consented,
  };
}

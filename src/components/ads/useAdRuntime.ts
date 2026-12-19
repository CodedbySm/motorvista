"use client";

import { useSyncExternalStore } from "react";
import { adsterraConfig, isProductionHostname } from "@/config/adsterra";

const CONSENT_KEY = "motorvista_ad_consent_v1";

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
    return window.localStorage.getItem(CONSENT_KEY) === "granted";
  } catch {
    return false;
  }
}

function getFalseSnapshot(): boolean {
  return false;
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
    getFalseSnapshot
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

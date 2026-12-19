"use client";

import React, { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";

const CONSENT_KEY = "motorvista_ad_consent_v1";

function subscribeConsent(callback: () => void) {
  window.addEventListener("mv-consent-updated", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("mv-consent-updated", callback);
    window.removeEventListener("storage", callback);
  };
}

function getNeedsConsentSnapshot(): boolean {
  try {
    return !window.localStorage.getItem(CONSENT_KEY);
  } catch {
    return true;
  }
}

function getServerSnapshot(): boolean {
  return false;
}

export function ConsentBanner() {
  const needsConsent = useSyncExternalStore(
    subscribeConsent,
    getNeedsConsentSnapshot,
    getServerSnapshot
  );
  const [forceOpen, setForceOpen] = useState(false);

  useEffect(() => {
    const openPrefs = () => setForceOpen(true);
    window.addEventListener("mv-open-cookie-prefs", openPrefs);
    return () => window.removeEventListener("mv-open-cookie-prefs", openPrefs);
  }, []);

  const savePreference = (status: "granted" | "essential-only") => {
    try {
      window.localStorage.setItem(CONSENT_KEY, status);
    } catch {
      // Ignore storage errors
    }
    setForceOpen(false);
    window.dispatchEvent(new Event("mv-consent-updated"));
  };

  if (!needsConsent && !forceOpen) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie and Advertising Preferences"
      className="fixed inset-x-0 bottom-3 z-50 mx-auto max-w-4xl px-3 sm:px-6"
    >
      <div className="waterglass-deep rounded-2xl border border-[#67DCEB]/30 p-4 sm:p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#67DCEB]/30 bg-[#67DCEB]/12 text-[#67DCEB]">
              <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="space-y-1.5 text-sm">
              <p className="font-display font-semibold text-[#F4FAFF]">
                Privacy &amp; Cookie Preferences on MotorVista
              </p>
              <p className="text-xs leading-relaxed text-[#A5B8C8] sm:text-sm">
                MotorVista requires no account or login. We use essential local
                browser storage for your vehicle comparison tray and, once enabled,
                third-party Adsterra advertising technologies subject to your choice.
                Read our{" "}
                <Link
                  href="/privacy-policy"
                  className="text-[#67DCEB] underline hover:text-[#38CDBB]"
                >
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="/cookie-policy"
                  className="text-[#67DCEB] underline hover:text-[#38CDBB]"
                >
                  Cookie Policy
                </Link>
                .
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => savePreference("essential-only")}
            aria-label="Close and keep essential storage only"
            className="rounded-lg p-1.5 text-[#A5B8C8] hover:bg-white/10 hover:text-[#F4FAFF]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => savePreference("essential-only")}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-[#F4FAFF] transition hover:bg-white/10"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => savePreference("granted")}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#67DCEB] to-[#38CDBB] px-4 py-2 text-xs font-bold text-[#07121C] transition hover:brightness-105"
          >
            Accept All &amp; Support Free Access
          </button>
        </div>
      </div>
    </div>
  );
}

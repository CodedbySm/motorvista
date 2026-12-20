"use client";

import React from "react";
import { SlidersHorizontal } from "lucide-react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

export default function CookiePolicyPage() {
  const reopenConsent = () => {
    window.dispatchEvent(new Event("mv-open-cookie-prefs"));
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "Cookie Policy" }]} />
      <LegalPageShell
        title="Cookie Policy (Draft Requiring Legal Review)"
        subtitle="Explanation of essential browser storage, consent preferences, and third-party advertising cookies."
      >
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            1. Essential Browser Storage
          </h2>
          <p>
            MotorVista uses strictly necessary <code>localStorage</code> entries so
            core user-initiated features function without an account:
          </p>
          <ul className="list-disc pl-5 text-xs text-[#A5B8C8] space-y-1">
            <li>
              <code>motorvista_compare_ids_v1</code> — remembers the 1–3 vehicle
              IDs you added to the comparison tray.
            </li>
            <li>
              <code>motorvista_ad_consent_v2</code> — stores your consent choice
              (<code>granted</code>, <code>dismissed</code>, or{" "}
              <code>essential-only</code>).
            </li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            2. Analytics Cookies
          </h2>
          <p>
            MotorVista does not currently run third-party analytics cookies. If an
            analytics service is introduced later, it will be documented here and
            subject to applicable consent controls.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            3. Advertising &amp; Third-Party Cookies
          </h2>
          <p>
            When production Adsterra publisher tags are active and you have not
            opted out via &ldquo;Essential Only&rdquo;, Adsterra and its
            advertising demand partners may set third-party cookies or local
            tokens for frequency capping, fraud prevention, and ad delivery.
            Choosing &ldquo;Essential Only&rdquo; prevents third-party Adsterra
            script execution.
          </p>
        </section>

        <section className="space-y-3 border-t border-white/10 pt-5">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            4. Manage Your Cookie Preferences
          </h2>
          <p className="text-xs text-[#A5B8C8]">
            You can update your preference at any time using the button below or
            via browser cookie-clearing settings.
          </p>
          <button
            type="button"
            onClick={reopenConsent}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#67DCEB] to-[#38CDBB] px-4 py-2.5 text-xs font-bold text-[#07121C]"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Open Cookie &amp; Advertising Preferences
          </button>
        </section>
      </LegalPageShell>
    </div>
  );
}

import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "Affiliate disclosure status for MotorVista — confirming whether affiliate links are active.",
  alternates: { canonical: "/affiliate-disclosure" },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "Affiliate Disclosure" }]} />
      <LegalPageShell
        title="Affiliate Disclosure"
        subtitle="Transparent status regarding affiliate links and commission partnerships."
      >
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            Current Affiliate Status:{" "}
            {siteConfig.hasAffiliateLinks ? "Active" : "No Affiliate Links Used"}
          </h2>
          {siteConfig.hasAffiliateLinks ? (
            <p>
              MotorVista participates in disclosed affiliate programmes and may
              earn a commission on qualifying referrals at no extra cost to
              visitors.
            </p>
          ) : (
            <p>
              MotorVista does <strong>not</strong> currently use affiliate links,
              referral tracking links, or dealership commission partnerships.
              External links on vehicle pages and guides point directly to
              official manufacturer websites, government portals, and safety
              authorities strictly for informational verification.
            </p>
          )}
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            Future Policy Commitment
          </h2>
          <p>
            If affiliate links are ever introduced in future (for instance, for
            automotive safety accessories or insurance comparators), this
            disclosure and every affected page will be updated before launch in
            accordance with applicable consumer disclosure standards.
          </p>
        </section>
      </LegalPageShell>
    </div>
  );
}

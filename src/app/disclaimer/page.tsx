import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Important informational, pricing, mileage, EV range, cost-calculator, and mechanical safety disclaimers for MotorVista.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "Disclaimer" }]} />
      <LegalPageShell
        title="Disclaimer"
        subtitle="Essential disclosures about independence, vehicle specifications, prices, mileage/range claims, and cost calculators."
      >
        <ul className="list-disc pl-5 space-y-3">
          <li>
            <strong>Independent Platform:</strong> {siteConfig.name} is an
            independent informational website. It is not affiliated with, endorsed
            by, or officially representing any automobile manufacturer,
            dealership, insurer, or lender unless explicitly stated.
          </li>
          <li>
            <strong>Dynamic Indian Pricing:</strong> Reference ex-showroom prices
            and state RTO / insurance breakdowns change regularly due to OEM
            revisions, taxes, and local charges. Always obtain an official
            written proforma quote from an authorized dealer.
          </li>
          <li>
            <strong>Variant &amp; Regional Spec Differences:</strong> Features,
            airbag counts, tyre sizes, and kerb weights vary by variant, model
            year, and state homologation.
          </li>
          <li>
            <strong>Claimed Mileage &amp; EV Range:</strong> ARAI, MIDC, IDC, and
            WMTC figures are measured in controlled laboratory test cycles.
            Real-world fuel economy and EV range vary with traffic, speed,
            climate control, payload, terrain, and driving habits.
          </li>
          <li>
            <strong>Calculator Estimates:</strong> The Price Explorer and Ownership
            Cost Calculator produce indicative estimates based on user inputs,
            not guaranteed on-road quotes or future running expenses.
          </li>
          <li>
            <strong>Not Professional Mechanical or Legal Advice:</strong>{" "}
            Maintenance and safety articles are educational and never replace
            your official manufacturer owner&rsquo;s manual or inspection by a
            certified technician.
          </li>
        </ul>
      </LegalPageShell>
    </div>
  );
}

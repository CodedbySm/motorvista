import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about MotorVista, an independent Indian automobile information, specification research, comparison, and buying-guide platform.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "About Us" }]} />
      <LegalPageShell
        title={`About ${siteConfig.name}`}
        subtitle="Explore Every Ride — Independent Indian Automobile Research, Specifications & Buying Advice."
      >
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            1. Our Mission
          </h2>
          <p>
            MotorVista is an independent automobile discovery and information
            platform focused on the Indian market (INR ₹). Our goal is to help
            first-time buyers, daily commuters, and families understand vehicle
            specifications, real-world ownership trade-offs, safety systems, and
            running costs without dealership sales pressure.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            2. Categories &amp; Tools We Cover
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-[#A5B8C8]">
            <li>Cars, Motorcycles, Petrol &amp; Electric Scooters, Electric Cars, Electric Bikes, and Strong-Hybrid Vehicles.</li>
            <li>Safety-oriented Automobile Accessories and plain-language Automotive Technology explainers.</li>
            <li>Interactive tools: Vehicle Comparison Tool (2–3 vehicles), multi-facet Vehicle Finder, Indian Price Explorer, and Ownership Cost Calculator.</li>
            <li>Maintenance &amp; Ownership Hub with safety-first inspection and warning-light guidance.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            3. Independence &amp; Free Access
          </h2>
          <p>
            MotorVista is not an official manufacturer website, automotive
            dealership, or broker. All specifications, guides, and calculators
            are freely accessible without user accounts, logins, or paywalls. The
            platform is designed to be supported via clearly labeled third-party
            advertising once live publisher credentials are configured.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            4. Operator Information (Configurable)
          </h2>
          <p className="text-[#A5B8C8]">
            Entity Name:{" "}
            <strong className="text-[#F4FAFF]">
              {siteConfig.owner.legalEntityName}
            </strong>
            <br />
            Editorial Desk: {siteConfig.owner.editorialTeamName}
            <br />
            Jurisdiction: {siteConfig.owner.jurisdiction}
          </p>
          <p>
            Have a question or specification correction? Visit our{" "}
            <Link href="/contact" className="text-[#67DCEB] underline">
              Contact Us
            </Link>{" "}
            or{" "}
            <Link href="/corrections-policy" className="text-[#67DCEB] underline">
              Corrections Policy
            </Link>{" "}
            pages.
          </p>
        </section>
      </LegalPageShell>
    </div>
  );
}

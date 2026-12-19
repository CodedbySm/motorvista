import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms governing acceptable use of MotorVista, intellectual property, external links, accuracy limitations, and liability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "Terms and Conditions" }]} />
      <LegalPageShell
        title="Terms and Conditions (Draft Requiring Legal Review)"
        subtitle="Rules and conditions governing access to and use of MotorVista."
      >
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            1. Acceptable Website Usage
          </h2>
          <p>
            You may use MotorVista for personal, non-commercial automotive
            research and educational reference. Automated scraping, artificial ad
            interaction, denial-of-service attempts, or unauthorized redistribution
            of site compilations is prohibited.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            2. Intellectual Property
          </h2>
          <p>
            Original articles, comparison structures, code, and editorial guides
            published on MotorVista remain the intellectual property of{" "}
            {siteConfig.owner.legalEntityName}. Manufacturer names, model names,
            and trademarks belong to their respective owners and are cited solely
            for factual identification.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            3. Content Accuracy &amp; External Links
          </h2>
          <p>
            While MotorVista verifies specifications against official manufacturer
            publications, vehicle trims, features, safety ratings, and INR prices
            change frequently. Links to external manufacturer websites, government
            portals, and third-party advertisements are provided for reference;
            MotorVista does not control external sites.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            4. Limitation of Liability &amp; Jurisdiction
          </h2>
          <p>
            All tools, price explorers, and calculators are provided &ldquo;as
            is&rdquo; for informational estimation. To the maximum extent permitted
            by applicable law, {siteConfig.owner.legalEntityName} shall not be
            liable for financial, purchasing, or mechanical decisions made in
            reliance on site estimates. Governing jurisdiction:{" "}
            {siteConfig.owner.jurisdiction}.
          </p>
        </section>
      </LegalPageShell>
    </div>
  );
}

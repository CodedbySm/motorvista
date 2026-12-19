import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Editorial Policy",
  description:
    "How MotorVista researches specifications, prioritizes official sources, separates opinion from fact, and maintains editorial independence.",
  alternates: { canonical: "/editorial-policy" },
};

export default function EditorialPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "Editorial Policy" }]} />
      <LegalPageShell
        title="Editorial Policy"
        subtitle="Our verification standards, source hierarchy, and strict separation between factual specifications and editorial commentary."
      >
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            1. Source Selection Hierarchy
          </h2>
          <p>
            MotorVista prioritizes primary documentation before secondary
            reporting:
          </p>
          <ol className="list-decimal pl-5 space-y-1 text-[#A5B8C8]">
            <li>Official vehicle manufacturer websites, specification sheets, and owner&rsquo;s manuals.</li>
            <li>Indian government transport portals (MoRTH, Parivahan) and energy bodies (BEE).</li>
            <li>Recognized safety testing organizations (Bharat NCAP and Global NCAP).</li>
            <li>Established automotive homologation agencies (such as ARAI).</li>
          </ol>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            2. Zero Fabricated Data &amp; Claimed vs Tested Clarity
          </h2>
          <p>
            MotorVista never invents unconfirmed prices, fuel economy numbers, EV
            ranges, launch dates, or crash ratings. Where independent road-test
            figures are unavailable, pages explicitly state &ldquo;Not
            independently tested by MotorVista&rdquo; alongside the certified
            ARAI/MIDC/IDC figure. Any data requiring confirmation is marked as
            requiring dealer or brochure verification.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            3. Separating Opinion From Fact
          </h2>
          <p>
            Every vehicle page isolates objective manufacturer specifications in
            structured specification tables and explicitly labels pros, cons, and
            suitable user commentary as Editorial Assessment.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            4. Editorial Independence &amp; Updates
          </h2>
          <p>
            Advertising placements do not influence vehicle specifications,
            comparison matrices, or buying-guide conclusions. Every vehicle record
            and article carries a visible Last Verified / Last Updated date. See our{" "}
            <Link href="/corrections-policy" className="text-[#67DCEB] underline">
              Corrections Policy
            </Link>{" "}
            to report updates ({siteConfig.owner.correctionsEmail}).
          </p>
        </section>
      </LegalPageShell>
    </div>
  );
}

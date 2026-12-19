import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Copyright & Intellectual Property",
  description:
    "Original content copyright, third-party automotive trademarks, image rights, and takedown contact procedure for MotorVista.",
  alternates: { canonical: "/copyright" },
};

export default function CopyrightPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "Copyright & IP" }]} />
      <LegalPageShell
        title="Copyright & Intellectual Property Information"
        subtitle="Ownership of original MotorVista content, respectful use of manufacturer trademarks, and copyright concern reporting."
      >
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            1. Original Content &amp; Interface
          </h2>
          <p>
            All original editorial guides, technical diagrams, comparison logic,
            software code, and design compositions on MotorVista are protected by
            copyright belonging to {siteConfig.owner.legalEntityName}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            2. Manufacturer Trademarks &amp; Factual Specifications
          </h2>
          <p>
            Vehicle brand names, model names, and system trademarks (such as
            Maruti Suzuki, Tata, Hyundai, Mahindra, Toyota, Honda, Royal Enfield,
            Bajaj, TVS, Yamaha, Ather, Ultraviolette, Revolt, MG, Bharat NCAP,
            Global NCAP) remain the property of their respective owners and are
            used strictly for nominative, factual identification.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            3. Image Rights &amp; Reporting Concerns
          </h2>
          <p>
            MotorVista uses original studio-generated unbadged visuals and custom
            vector diagrams rather than copying copyrighted third-party press or
            publication photos. If you believe any content infringes your
            intellectual property rights, contact{" "}
            <span className="font-mono text-[#67DCEB]">
              {siteConfig.owner.copyrightEmail}
            </span>{" "}
            with the exact URL and supporting ownership details.
          </p>
        </section>
      </LegalPageShell>
    </div>
  );
}

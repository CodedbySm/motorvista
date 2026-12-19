import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Corrections Policy",
  description:
    "How readers and manufacturers can report incorrect vehicle specifications, INR prices, or factual errors on MotorVista.",
  alternates: { canonical: "/corrections-policy" },
};

export default function CorrectionsPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "Corrections Policy" }]} />
      <LegalPageShell
        title="Corrections Policy"
        subtitle="Our transparent procedure for reporting, verifying, and updating factual errors across vehicle records and articles."
      >
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            1. Commitment to Factual Accuracy
          </h2>
          <p>
            Automobile specifications, variant names, airbag counts, and Indian
            ex-showroom prices change over model years. When a factual error or
            outdated figure is identified, {siteConfig.owner.editorialTeamName}{" "}
            verifies the claim against official manufacturer brochures and updates
            the record along with its Last Verified / Updated date.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            2. How to Submit a Correction
          </h2>
          <p>
            Email{" "}
            <span className="font-mono text-[#67DCEB]">
              {siteConfig.owner.correctionsEmail}
            </span>{" "}
            or use the Corrections department on our{" "}
            <Link href="/contact" className="text-[#67DCEB] underline">
              Contact Us
            </Link>{" "}
            page with:
          </p>
          <ul className="list-disc pl-5 text-[#A5B8C8] space-y-1">
            <li>The exact MotorVista page URL.</li>
            <li>The specific specification, variant price, or statement in question.</li>
            <li>A link or reference to the official manufacturer specification sheet or government notice.</li>
          </ul>
        </section>
      </LegalPageShell>
    </div>
  );
}

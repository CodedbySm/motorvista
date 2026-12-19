import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Advertising Disclosure",
  description:
    "How MotorVista labels third-party Adsterra advertisements and keeps paid placements separate from editorial content.",
  alternates: { canonical: "/advertising-disclosure" },
};

export default function AdvertisingDisclosurePage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "Advertising Disclosure" }]} />
      <LegalPageShell
        title="Advertising Disclosure"
        subtitle="Clear separation between third-party display/native advertising and MotorVista's independent editorial research."
      >
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            1. How MotorVista Remains Free
          </h2>
          <p>
            MotorVista does not charge subscription fees or require logins. To
            fund hosting, research, and ongoing maintenance, the site integrates
            configurable third-party advertising slots via Adsterra (using
            dedicated publisher codes specific to MotorVista once approved).
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            2. Clear Labeling &amp; Non-Deceptive Placement
          </h2>
          <p>
            All display banners, sidebar units, and native ad containers are
            clearly identified as advertisements and physically separated from
            vehicle cards, interactive buttons, and specification tables. We never
            disguise paid advertisements as vehicle listings or editorial guides.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            3. Editorial Neutrality
          </h2>
          <p>
            Advertisers and ad networks do not review, approve, or alter our
            vehicle specifications, comparison logic, or buying advice. Direct
            advertising enquiries may be sent to{" "}
            <span className="font-mono text-[#67DCEB]">
              {siteConfig.owner.advertisingEmail}
            </span>
            .
          </p>
        </section>
      </LegalPageShell>
    </div>
  );
}

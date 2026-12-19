import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "MotorVista's commitment to accessible contrast, keyboard navigation, screen-reader semantics, and reduced motion.",
  alternates: { canonical: "/accessibility-statement" },
};

export default function AccessibilityStatementPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "Accessibility Statement" }]} />
      <LegalPageShell
        title="Accessibility Statement"
        subtitle="Making MotorVista's Waterglass interface usable via keyboard, screen readers, and assistive technologies."
      >
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            1. Accessibility Standards &amp; Design Decisions
          </h2>
          <p>
            MotorVista aims to align with WCAG 2.1 Level AA guidelines while
            preserving a frosted Waterglass aesthetic:
          </p>
          <ul className="list-disc pl-5 text-[#A5B8C8] space-y-1">
            <li>High-contrast text surfaces (<code>#F4FAFF</code> and <code>#A5B8C8</code> over deep navy/slate glass panels).</li>
            <li>Skip-to-main-content keyboard landmark and visible <code>:focus-visible</code> outlines across interactive controls.</li>
            <li>Semantic HTML landmarks (<code>header</code>, <code>nav</code>, <code>main</code>, <code>article</code>, <code>aside</code>, <code>footer</code>) and accessible table headers.</li>
            <li>Native top-layer mobile drawer dialog with Escape-key and backdrop dismissal.</li>
            <li><code>prefers-reduced-motion</code> support disabling non-essential hover transitions and smooth scrolling.</li>
          </ul>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            2. Reporting Accessibility Issues
          </h2>
          <p>
            If you encounter an accessibility barrier on any MotorVista page,
            please contact{" "}
            <span className="font-mono text-[#67DCEB]">
              {siteConfig.owner.accessibilityEmail}
            </span>{" "}
            with the page URL and assistive technology details.
          </p>
        </section>
      </LegalPageShell>
    </div>
  );
}

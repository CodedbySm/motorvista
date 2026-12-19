import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How MotorVista handles technical logs, local browser storage, advertising technologies, privacy choices, and user rights.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
      <LegalPageShell
        title="Privacy Policy (Draft Requiring Legal Review)"
        subtitle="Transparency regarding data minimization, local browser storage, hosting logs, and third-party advertising partners."
      >
        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            1. Zero Account &amp; Data Minimization Architecture
          </h2>
          <p>
            MotorVista does not require registration, login, user accounts, or
            subscriptions. We do not maintain user profile databases or collect
            personal contact records through our static pages. If you choose to
            email us directly via our{" "}
            <Link href="/contact" className="text-[#67DCEB] underline">
              Contact page
            </Link>
            , we receive only the information you send in that email.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            2. Technical Logs &amp; Hosting Infrastructure
          </h2>
          <p>
            When you access MotorVista, our static hosting / CDN provider may
            automatically record standard server/edge logs (such as IP address,
            browser user-agent, timestamp, and requested URL) strictly for network
            security, DDoS mitigation, and operational reliability.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            3. Browser Storage &amp; Cookies
          </h2>
          <p>
            MotorVista uses essential browser <code>localStorage</code> keys solely
            to remember your selected vehicles in the comparison tray and your
            advertising consent preference. See our{" "}
            <Link href="/cookie-policy" className="text-[#67DCEB] underline">
              Cookie Policy
            </Link>{" "}
            for controls.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            4. Third-Party Advertising Partners (Adsterra)
          </h2>
          <p>
            Once live publisher codes are configured and you grant advertising
            consent, third-party advertising partner Adsterra may place cookies or
            read technical signals (such as device type, IP-derived region, and
            ad interaction events) subject to Adsterra&rsquo;s own privacy policy.
            No advertising scripts execute while preview mode is active or if
            you choose &ldquo;Essential Only&rdquo; in our consent banner.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            5. Analytics, Data Retention &amp; Privacy Rights
          </h2>
          <p>
            MotorVista does not currently embed third-party behavioural analytics
            trackers; if analytics are added in future, this policy will be
            updated before activation. Under applicable data protection frameworks
            (including India&rsquo;s Digital Personal Data Protection Act, 2023 and
            comparable international standards), you may request access,
            correction, or erasure of any correspondence sent to us, and withdraw
            advertising consent at any time via the footer Cookie Preferences link.
          </p>
        </section>

        <section className="space-y-1">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            6. Privacy Contact
          </h2>
          <p className="text-[#A5B8C8]">
            Entity: {siteConfig.owner.legalEntityName}
            <br />
            Privacy Email:{" "}
            <span className="font-mono text-[#F4FAFF]">
              {siteConfig.owner.privacyEmail}
            </span>
          </p>
        </section>
      </LegalPageShell>
    </div>
  );
}

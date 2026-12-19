import React from "react";
import { ShieldAlert } from "lucide-react";
import { siteConfig } from "@/config/site";

export function LegalPageShell({
  title,
  subtitle,
  lastUpdated = siteConfig.owner.lastLegalReviewDate,
  children,
}: {
  title: string;
  subtitle: string;
  lastUpdated?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 space-y-6">
      <header className="waterglass-panel rounded-3xl p-6 sm:p-8 space-y-3">
        <p className="text-xs font-semibold tracking-wider text-[#67DCEB] uppercase">
          MotorVista Governance &amp; Legal Information
        </p>
        <h1 className="font-display text-3xl font-bold text-[#F4FAFF] sm:text-4xl">
          {title}
        </h1>
        <p className="text-sm text-[#A5B8C8] sm:text-base">{subtitle}</p>
        <p className="text-xs text-[#A5B8C8]">
          Last Updated / Reviewed: <strong className="text-[#F4FAFF]">{lastUpdated}</strong>
        </p>
      </header>

      <aside className="rounded-2xl border border-amber-400/35 bg-amber-500/10 p-4 text-xs leading-relaxed text-[#F4FAFF]/90 flex items-start gap-3">
        <ShieldAlert
          className="mt-0.5 h-4 w-4 shrink-0 text-amber-300"
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold text-amber-200">
            Owner Configuration &amp; Pre-Launch Legal Review Notice
          </p>
          <p className="mt-1 text-[#A5B8C8]">
            {siteConfig.owner.requiresLegalReviewNotice} Verify applicable Indian
            legislation (including the Digital Personal Data Protection Act, 2023,
            Consumer Protection rules, and ASCI advertising guidelines) and target
            jurisdictions prior to public launch.
          </p>
        </div>
      </aside>

      <div className="waterglass-deep rounded-3xl p-6 sm:p-8 space-y-6 text-sm leading-relaxed text-[#F4FAFF]/90">
        {children}
      </div>
    </div>
  );
}

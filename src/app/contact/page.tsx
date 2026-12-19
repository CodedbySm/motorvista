"use client";

import React, { useState } from "react";
import { Mail, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildSafeMailto } from "@/lib/security";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { LegalPageShell } from "@/components/LegalPageShell";

type EnquiryType = "general" | "corrections" | "business" | "advertising";

const ENQUIRY_CHANNELS: Record<
  EnquiryType,
  { label: string; email: string; hint: string }
> = {
  general: {
    label: "General Enquiries",
    email: siteConfig.owner.generalEmail,
    hint: "Reader questions, guide feedback, and general site enquiries.",
  },
  corrections: {
    label: "Specification & Price Corrections",
    email: siteConfig.owner.correctionsEmail,
    hint: "Report outdated ex-showroom pricing, variant changes, or spec errors with an official brochure link.",
  },
  business: {
    label: "Business Enquiries",
    email: siteConfig.owner.businessEmail,
    hint: "Press releases, official manufacturer specification updates, and editorial partnerships.",
  },
  advertising: {
    label: "Advertising Enquiries",
    email: siteConfig.owner.advertisingEmail,
    hint: "Display advertising, Adsterra/sponsorship compliance, and media inquiries.",
  },
};

export default function ContactPage() {
  const [channel, setChannel] = useState<EnquiryType>("general");
  const [subject, setSubject] = useState("");
  const [details, setDetails] = useState("");

  const active = ENQUIRY_CHANNELS[channel];
  const mailtoHref = buildSafeMailto(
    active.email,
    subject || `[MotorVista ${active.label}]`,
    details || "Please describe your enquiry or specification correction here."
  );

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 sm:px-6">
      <Breadcrumbs items={[{ label: "Contact Us" }]} />
      <LegalPageShell
        title="Contact MotorVista"
        subtitle="Reach the appropriate MotorVista desk for general questions, factual corrections, business press kits, or advertising enquiries."
      >
        <section className="grid gap-4 sm:grid-cols-2">
          {(Object.keys(ENQUIRY_CHANNELS) as EnquiryType[]).map((key) => {
            const item = ENQUIRY_CHANNELS[key];
            return (
              <div
                key={key}
                className="rounded-2xl border border-white/12 bg-white/[0.03] p-4 space-y-1.5"
              >
                <p className="flex items-center gap-2 font-display text-sm font-bold text-[#F4FAFF]">
                  <Mail className="h-4 w-4 text-[#67DCEB]" aria-hidden="true" />
                  {item.label}
                </p>
                <p className="text-xs text-[#A5B8C8]">{item.hint}</p>
                <p className="font-mono text-xs text-[#67DCEB] break-all">
                  {item.email}
                </p>
              </div>
            );
          })}
        </section>

        <section className="space-y-4 border-t border-white/10 pt-5">
          <div>
            <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
              Compose Direct Email Message
            </h2>
            <p className="mt-1 text-xs text-[#A5B8C8]">
              MotorVista collects zero unnecessary personal data on our servers.
              This helper opens your own email client directly without storing
              form submissions.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-channel"
                className="mb-1 block text-xs font-semibold text-[#A5B8C8]"
              >
                Department
              </label>
              <select
                id="contact-channel"
                value={channel}
                onChange={(e) => setChannel(e.target.value as EnquiryType)}
                className="w-full rounded-xl border border-white/16 bg-[#07121C] px-3 py-2 text-sm text-[#F4FAFF]"
              >
                <option value="general">General Enquiries</option>
                <option value="corrections">Corrections</option>
                <option value="business">Business Enquiries</option>
                <option value="advertising">Advertising Enquiries</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1 block text-xs font-semibold text-[#A5B8C8]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                type="text"
                maxLength={140}
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g., Specification update for Tata Nexon"
                className="w-full rounded-xl border border-white/16 bg-[#07121C] px-3 py-2 text-sm text-[#F4FAFF]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="mb-1 block text-xs font-semibold text-[#A5B8C8]"
            >
              Message Details (Include official URL/brochure if reporting a correction)
            </label>
            <textarea
              id="contact-message"
              rows={4}
              maxLength={1200}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Write your enquiry or factual correction details..."
              className="w-full rounded-xl border border-white/16 bg-[#07121C] px-3 py-2 text-sm text-[#F4FAFF]"
            />
          </div>

          <a
            href={mailtoHref}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#67DCEB] to-[#38CDBB] px-5 py-2.5 text-xs font-bold text-[#07121C]"
          >
            <Send className="h-3.5 w-3.5" aria-hidden="true" />
            Open in Email Client ({active.email})
          </a>
        </section>

        <section className="space-y-1 border-t border-white/10 pt-5 text-xs text-[#A5B8C8]">
          <p className="font-semibold text-[#F4FAFF]">
            Configurable Owner &amp; Postal Details
          </p>
          <p>Legal Entity: {siteConfig.owner.legalEntityName}</p>
          <p>Mailing Address: {siteConfig.owner.mailingAddress}</p>
          <p>Jurisdiction: {siteConfig.owner.jurisdiction}</p>
        </section>
      </LegalPageShell>
    </div>
  );
}

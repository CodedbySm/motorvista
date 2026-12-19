import React from "react";
import { AlertTriangle, CheckCircle2, ExternalLink, Wrench } from "lucide-react";
import type { MaintenanceTopic } from "@/data/types";
import { sanitizeExternalUrl } from "@/lib/security";
import { TechDiagram } from "@/components/TechDiagram";
import { NativeBannerAd } from "@/components/ads/NativeBannerAd";
import { SidebarAd } from "@/components/ads/SidebarAd";

export function MaintenanceHub({ topic }: { topic: MaintenanceTopic }) {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <article className="lg:col-span-8 space-y-6">
        <header className="waterglass-panel rounded-3xl p-6 sm:p-8 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full border border-[#38CDBB]/40 bg-[#38CDBB]/15 px-3 py-0.5 font-semibold text-[#38CDBB]">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              {topic.appliesTo}
            </span>
            <span className="text-[#A5B8C8]">
              Published: {topic.publishedDate} · Updated: {topic.lastUpdated}
            </span>
          </div>

          <h1 className="font-display text-2xl font-bold text-[#F4FAFF] sm:text-4xl">
            {topic.title}
          </h1>
          <p className="text-sm leading-relaxed text-[#A5B8C8] sm:text-base">
            {topic.summary}
          </p>
        </header>

        {/* Mandatory Safety Precaution Box */}
        <aside
          aria-label="Safety Precaution"
          className="rounded-2xl border border-amber-400/45 bg-amber-500/10 p-5"
        >
          <h2 className="flex items-center gap-2 font-display text-sm font-bold text-amber-300 uppercase">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
            Mandatory Safety Precaution
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#F4FAFF]/95">
            {topic.safetyPrecaution}
          </p>
        </aside>

        {topic.sections.map((section) => (
          <section
            key={section.heading}
            className="waterglass-deep rounded-2xl p-6 space-y-3"
          >
            <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p} className="text-sm leading-relaxed text-[#F4FAFF]/90">
                {p}
              </p>
            ))}
            {section.diagramType ? (
              <TechDiagram type={section.diagramType} />
            ) : null}
          </section>
        ))}

        <NativeBannerAd placementId="mv-editorial-native-inline" />

        <section className="waterglass-panel rounded-2xl p-6 space-y-3">
          <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
            Practical Owner Checklist
          </h2>
          <ul className="space-y-2 text-sm text-[#F4FAFF]/90">
            {topic.checklist.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#38CDBB]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="waterglass-deep rounded-2xl p-5 space-y-2">
          <h2 className="font-display text-xs font-bold text-[#A5B8C8] uppercase">
            Authoritative References
          </h2>
          <ul className="flex flex-wrap gap-3 text-xs">
            {topic.sources.map((src) => (
              <li key={src.label}>
                <a
                  href={sanitizeExternalUrl(src.url)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[#67DCEB] hover:underline"
                >
                  {src.label}
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>

      <aside className="lg:col-span-4 space-y-6">
        <div className="sticky top-24">
          <SidebarAd
            primaryPlacementId="mv-editorial-sidebar-300x250"
            secondaryPlacementId="mv-editorial-sidebar-160x300"
          />
        </div>
      </aside>
    </div>
  );
}

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Calendar, CheckCircle2, ExternalLink } from "lucide-react";
import type { GuideRecord } from "@/data/types";
import { getGuideBySlug } from "@/data/guides";
import { sanitizeExternalUrl } from "@/lib/security";
import { AdSlot } from "@/components/ads/AdSlot";
import { NativeBannerAd } from "@/components/ads/NativeBannerAd";
import { SidebarAd } from "@/components/ads/SidebarAd";
import { TechDiagram } from "@/components/TechDiagram";

export function BuyingGuide({ guide }: { guide: GuideRecord }) {
  const related = guide.relatedGuideSlugs
    .map((slug) => getGuideBySlug(slug))
    .filter((g): g is GuideRecord => Boolean(g));

  return (
    <div className="space-y-8">
      {/* Top Ad Placement */}
      <div className="flex justify-center">
        <AdSlot placementId="mv-guides-top-728x90" />
        <AdSlot placementId="mv-guides-top-320x50" />
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <article className="lg:col-span-8 space-y-6">
          <header className="waterglass-panel overflow-hidden rounded-3xl">
            <div className="relative aspect-[21/9] w-full bg-[#0C1C2A]">
              <Image
                src={guide.image}
                alt={guide.title}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#07121C] via-[#07121C]/40 to-transparent"
                aria-hidden="true"
              />
            </div>

            <div className="space-y-3 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#A5B8C8]">
                <span className="rounded-full border border-[#67DCEB]/40 bg-[#67DCEB]/15 px-3 py-0.5 font-semibold text-[#67DCEB]">
                  {guide.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  {guide.readTime}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Published: {guide.publishedDate} · Updated: {guide.lastUpdated}
                </span>
              </div>

              <h1 className="font-display text-2xl font-bold text-[#F4FAFF] sm:text-4xl">
                {guide.title}
              </h1>
              <p className="text-sm leading-relaxed text-[#A5B8C8] sm:text-base">
                {guide.summary}
              </p>
            </div>
          </header>

          {/* Sections */}
          <div className="space-y-6">
            {guide.sections.map((section, idx) => (
              <React.Fragment key={section.heading}>
                <section className="waterglass-deep rounded-2xl p-6 space-y-3">
                  <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
                    {section.heading}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="text-sm leading-relaxed text-[#F4FAFF]/90"
                    >
                      {p}
                    </p>
                  ))}
                  {section.bullets ? (
                    <ul className="space-y-2 pt-1 text-sm text-[#A5B8C8]">
                      {section.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="text-[#67DCEB]">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {section.diagramType ? (
                    <TechDiagram type={section.diagramType} />
                  ) : null}
                </section>

                {idx === 0 ? (
                  <NativeBannerAd placementId="mv-guides-native-inline" />
                ) : null}
              </React.Fragment>
            ))}
          </div>

          {/* Practical Examples */}
          <section className="waterglass-deep rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#38CDBB]">
              Practical Indian Examples
            </h2>
            <ul className="space-y-2 text-sm text-[#F4FAFF]/90">
              {guide.examples.map((ex) => (
                <li key={ex} className="flex gap-2">
                  <span className="text-[#38CDBB]">→</span>
                  <span>{ex}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Key Takeaways */}
          <section className="waterglass-panel rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
              Key Takeaways
            </h2>
            <ul className="space-y-2 text-sm text-[#F4FAFF]/90">
              {guide.keyTakeaways.map((item) => (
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

          {/* Sources */}
          <section className="waterglass-deep rounded-2xl p-5 space-y-2">
            <h2 className="font-display text-sm font-bold text-[#F4FAFF] uppercase">
              Authoritative Sources &amp; References
            </h2>
            <ul className="flex flex-wrap gap-3 text-xs">
              {guide.sources.map((src) => (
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

          {/* Related Guides */}
          {related.length > 0 ? (
            <section className="space-y-3">
              <h2 className="font-display text-xl font-bold text-[#F4FAFF]">
                Related Buying Guides
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/buying-guides/${rel.slug}`}
                    className="waterglass-card rounded-2xl p-4 block"
                  >
                    <span className="text-[11px] font-semibold text-[#67DCEB]">
                      {rel.category}
                    </span>
                    <p className="mt-1 font-display text-sm font-bold text-[#F4FAFF]">
                      {rel.title}
                    </p>
                    <p className="mt-1 line-clamp-2 text-xs text-[#A5B8C8]">
                      {rel.summary}
                    </p>
                  </Link>
                ))}
              </div>
            </section>
          ) : null}
        </article>

        <aside className="lg:col-span-4 space-y-6">
          <div className="sticky top-24 space-y-6">
            <SidebarAd
              primaryPlacementId="mv-guides-sidebar-300x250"
              secondaryPlacementId="mv-guides-sidebar-160x600"
            />
            <div className="waterglass-deep rounded-2xl p-5 space-y-3">
              <h3 className="font-display text-sm font-bold text-[#F4FAFF]">
                Research Tools
              </h3>
              <div className="flex flex-col gap-2 text-xs">
                <Link
                  href="/finder"
                  className="rounded-xl border border-white/14 bg-white/5 px-3 py-2 font-medium text-[#F4FAFF] hover:text-[#67DCEB]"
                >
                  Open Vehicle Finder
                </Link>
                <Link
                  href="/compare"
                  className="rounded-xl border border-white/14 bg-white/5 px-3 py-2 font-medium text-[#F4FAFF] hover:text-[#67DCEB]"
                >
                  Compare Vehicles Side-by-Side
                </Link>
                <Link
                  href="/price-explorer"
                  className="rounded-xl border border-white/14 bg-white/5 px-3 py-2 font-medium text-[#F4FAFF] hover:text-[#67DCEB]"
                >
                  Price Explorer &amp; Cost Calculator
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

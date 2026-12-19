import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, Cpu, ExternalLink } from "lucide-react";
import { AUTO_TECH_TOPICS, getTechTopicBySlug } from "@/data/technology";
import { siteConfig } from "@/config/site";
import { safeJsonLd, sanitizeExternalUrl } from "@/lib/security";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TechDiagram } from "@/components/TechDiagram";
import { NativeBannerAd } from "@/components/ads/NativeBannerAd";
import { SidebarAd } from "@/components/ads/SidebarAd";

export function generateStaticParams() {
  return AUTO_TECH_TOPICS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTechTopicBySlug(slug);
  if (!topic) return {};
  return {
    title: topic.title,
    description: topic.summary,
    alternates: { canonical: `/auto-technology/${topic.slug}` },
  };
}

export default async function AutoTechDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getTechTopicBySlug(slug);
  if (!topic) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: topic.title,
    description: topic.summary,
    datePublished: topic.publishedDate,
    dateModified: topic.lastUpdated,
    author: { "@type": "Organization", name: siteConfig.owner.editorialTeamName },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }}
      />
      <Breadcrumbs
        items={[
          { label: "Auto Technology", href: "/auto-technology" },
          { label: topic.title },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <article className="lg:col-span-8 space-y-6">
          <header className="waterglass-panel rounded-3xl p-6 sm:p-8 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full border border-[#67DCEB]/40 bg-[#67DCEB]/15 px-3 py-0.5 font-semibold text-[#67DCEB]">
                <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                {topic.domain}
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

          {topic.sections.map((section, idx) => (
            <React.Fragment key={section.heading}>
              <section className="waterglass-deep rounded-2xl p-6 space-y-3">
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
              {idx === 0 ? (
                <NativeBannerAd placementId="mv-editorial-native-inline" />
              ) : null}
            </React.Fragment>
          ))}

          <section className="waterglass-panel rounded-2xl p-6 space-y-3">
            <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
              Key Takeaways
            </h2>
            <ul className="space-y-2 text-sm text-[#F4FAFF]/90">
              {topic.keyTakeaways.map((item) => (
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
              Sources &amp; Technical References
            </h2>
            <ul className="flex flex-wrap gap-3 text-xs">
              {topic.sources.map((s) => (
                <li key={s.label}>
                  <a
                    href={sanitizeExternalUrl(s.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#67DCEB] hover:underline"
                  >
                    {s.label}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <aside className="lg:col-span-4">
          <div className="sticky top-24">
            <SidebarAd
              primaryPlacementId="mv-editorial-sidebar-300x250"
              secondaryPlacementId="mv-editorial-sidebar-160x300"
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

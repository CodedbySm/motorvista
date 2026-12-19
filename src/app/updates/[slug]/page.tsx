import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Calendar, ExternalLink } from "lucide-react";
import { UPDATE_ARTICLES, getUpdateBySlug } from "@/data/articles";
import { siteConfig } from "@/config/site";
import { safeJsonLd, sanitizeExternalUrl } from "@/lib/security";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { SidebarAd } from "@/components/ads/SidebarAd";
import { NativeBannerAd } from "@/components/ads/NativeBannerAd";

export function generateStaticParams() {
  return UPDATE_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getUpdateBySlug(slug);
  if (!article) return {};
  return {
    title: article.headline,
    description: article.summary,
    alternates: { canonical: `/updates/${article.slug}` },
    openGraph: {
      type: "article",
      title: `${article.headline} | ${siteConfig.name}`,
      description: article.summary,
      publishedTime: article.publishedDate,
      modifiedTime: article.lastUpdated,
      images: [article.image],
    },
  };
}

export default async function UpdateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getUpdateBySlug(slug);
  if (!article) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.headline,
    description: article.summary,
    datePublished: article.publishedDate,
    dateModified: article.lastUpdated,
    author: { "@type": "Organization", name: siteConfig.owner.editorialTeamName },
    publisher: { "@type": "Organization", name: siteConfig.name },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleJsonLd) }}
      />
      <Breadcrumbs
        items={[
          { label: "Automobile Updates", href: "/updates" },
          { label: article.headline },
        ]}
      />

      <div className="grid gap-8 lg:grid-cols-12">
        <article className="lg:col-span-8 space-y-6">
          <header className="waterglass-panel overflow-hidden rounded-3xl">
            <div className="relative aspect-[21/9] w-full bg-[#0C1C2A]">
              <Image
                src={article.image}
                alt={article.headline}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
              />
            </div>
            <div className="space-y-3 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#A5B8C8]">
                <span className="rounded-full border border-[#67DCEB]/40 bg-[#67DCEB]/15 px-3 py-0.5 font-semibold text-[#67DCEB]">
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Event Date: {article.eventDate} · Published:{" "}
                  {article.publishedDate} · Updated: {article.lastUpdated}
                </span>
              </div>
              <h1 className="font-display text-2xl font-bold text-[#F4FAFF] sm:text-4xl">
                {article.headline}
              </h1>
              <p className="text-sm leading-relaxed text-[#A5B8C8] sm:text-base">
                {article.summary}
              </p>
            </div>
          </header>

          <section className="waterglass-deep rounded-2xl p-6 space-y-4">
            <h2 className="font-display text-lg font-bold text-[#F4FAFF]">
              Factual Report
            </h2>
            {article.factualReport.map((para) => (
              <p key={para} className="text-sm leading-relaxed text-[#F4FAFF]/90">
                {para}
              </p>
            ))}
          </section>

          <NativeBannerAd placementId="mv-editorial-native-inline" />

          <section className="rounded-2xl border border-[#5C9DF5]/35 bg-[#5C9DF5]/10 p-5 space-y-2">
            <h2 className="font-display text-sm font-bold text-[#5C9DF5] uppercase">
              Editorial Interpretation (Separate From Factual Report)
            </h2>
            <p className="text-sm leading-relaxed text-[#F4FAFF]/90">
              {article.editorialContext}
            </p>
          </section>

          <div className="waterglass-deep rounded-2xl p-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#A5B8C8]">
            <span>
              Primary Source:{" "}
              <strong className="text-[#F4FAFF]">{article.sourceName}</strong>
            </span>
            <a
              href={sanitizeExternalUrl(article.sourceUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#67DCEB] hover:underline"
            >
              Verify Official Source
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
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

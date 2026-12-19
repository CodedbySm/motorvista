import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BUYING_GUIDES, getGuideBySlug } from "@/data/guides";
import { siteConfig } from "@/config/site";
import { safeJsonLd } from "@/lib/security";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { BuyingGuide } from "@/components/BuyingGuide";

export function generateStaticParams() {
  return BUYING_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return {};
  return {
    title: guide.title,
    description: guide.summary,
    alternates: { canonical: `/buying-guides/${guide.slug}` },
    openGraph: {
      type: "article",
      title: `${guide.title} | ${siteConfig.name}`,
      description: guide.summary,
      publishedTime: guide.publishedDate,
      modifiedTime: guide.lastUpdated,
      images: [guide.image],
    },
  };
}

export default async function BuyingGuideDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) notFound();

  const base = siteConfig.url.replace(/\/$/, "");
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.summary,
    datePublished: guide.publishedDate,
    dateModified: guide.lastUpdated,
    author: {
      "@type": "Organization",
      name: siteConfig.owner.editorialTeamName,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
    mainEntityOfPage: `${base}/buying-guides/${guide.slug}`,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(articleSchema) }}
      />
      <Breadcrumbs
        items={[
          { label: "Buying Guides", href: "/buying-guides" },
          { label: guide.title },
        ]}
      />
      <BuyingGuide guide={guide} />
    </div>
  );
}

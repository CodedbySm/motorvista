import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MAINTENANCE_TOPICS, getMaintenanceBySlug } from "@/data/maintenance";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { MaintenanceHub } from "@/components/MaintenanceHub";

export function generateStaticParams() {
  return MAINTENANCE_TOPICS.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = getMaintenanceBySlug(slug);
  if (!topic) return {};
  return {
    title: topic.title,
    description: topic.summary,
    alternates: { canonical: `/maintenance/${topic.slug}` },
  };
}

export default async function MaintenanceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = getMaintenanceBySlug(slug);
  if (!topic) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <Breadcrumbs
        items={[
          { label: "Maintenance & Ownership", href: "/maintenance" },
          { label: topic.title },
        ]}
      />
      <MaintenanceHub topic={topic} />
    </div>
  );
}

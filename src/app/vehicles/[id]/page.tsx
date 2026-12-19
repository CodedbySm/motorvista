import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_VEHICLES, getCategoryLabel, getVehicleBySlug } from "@/data/vehicles";
import { siteConfig } from "@/config/site";
import { safeJsonLd } from "@/lib/security";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VehicleDetails } from "@/components/VehicleDetails";

export function generateStaticParams() {
  return ALL_VEHICLES.map((v) => ({ id: v.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const vehicle = getVehicleBySlug(id);
  if (!vehicle) return {};

  const title = `${vehicle.name} — Price, Specs, Mileage & Overview`;
  return {
    title,
    description: vehicle.overview,
    alternates: { canonical: `/vehicles/${vehicle.slug}` },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description: vehicle.overview,
      url: `/vehicles/${vehicle.slug}`,
      images: [vehicle.image],
    },
  };
}

export default async function VehicleDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const vehicle = getVehicleBySlug(id);
  if (!vehicle) notFound();

  const categoryLabel = getCategoryLabel(vehicle.category);
  const categoryHref = `/category/${vehicle.category}`;
  const base = siteConfig.url.replace(/\/$/, "");

  const vehicleSchema = {
    "@context": "https://schema.org",
    "@type": "Vehicle",
    name: vehicle.name,
    brand: {
      "@type": "Brand",
      name: vehicle.brandName,
    },
    model: vehicle.model,
    vehicleModelDate: String(vehicle.modelYear),
    bodyType: vehicle.bodyType,
    description: vehicle.overview,
    image: `${base}${vehicle.image}`,
    url: `${base}/vehicles/${vehicle.slug}`,
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(vehicleSchema) }}
      />
      <Breadcrumbs
        items={[
          { label: `${categoryLabel}s`, href: categoryHref },
          { label: vehicle.name },
        ]}
      />
      <VehicleDetails vehicle={vehicle} />
    </div>
  );
}

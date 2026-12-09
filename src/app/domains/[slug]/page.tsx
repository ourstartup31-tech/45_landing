import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DOMAINS } from "@/data/siteData";
import { DomainDetailPage } from "@/components/DomainDetailPage";
import { RouteShellFallback } from "@/components/RouteShellFallback";

export function generateStaticParams() {
  return DOMAINS.map((domain) => ({ slug: domain.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const domain = DOMAINS.find((d) => d.slug === slug);
  if (!domain) {
    return { title: "45°" };
  }
  return {
    title: `${domain.label} — 45°`,
    description: domain.description,
  };
}

async function DomainRouteContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const domain = DOMAINS.find((d) => d.slug === slug);
  if (!domain) {
    notFound();
  }

  return <DomainDetailPage domain={domain} />;
}

export default function DomainPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <RouteShellFallback
          backHref="/#domains"
          backLabel="Back to All Domains"
        />
      }
    >
      <DomainRouteContent params={params} />
    </Suspense>
  );
}

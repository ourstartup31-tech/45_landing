import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DOMAINS } from "@/data/siteData";
import { DomainDetailPage } from "@/components/DomainDetailPage";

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

export default async function DomainPage({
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

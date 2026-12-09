import React, { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/siteData";
import { ProjectDetailPage } from "@/components/ProjectDetailPage";
import { RouteShellFallback } from "@/components/RouteShellFallback";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) {
    return { title: "45°" };
  }
  return {
    title: `${project.title} — 45°`,
    description: project.description,
  };
}

async function WorkRouteContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);
  if (!project) {
    notFound();
  }

  return <ProjectDetailPage project={project} />;
}

export default function WorkProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <RouteShellFallback
          backHref="/#work"
          backLabel="Back to Selected Work"
          tone="dark"
        />
      }
    >
      <WorkRouteContent params={params} />
    </Suspense>
  );
}

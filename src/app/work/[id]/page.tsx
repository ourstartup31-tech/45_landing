import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/data/siteData";
import { ProjectDetailPage } from "@/components/ProjectDetailPage";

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

export default async function WorkProjectPage({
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

import { getProject } from "@/content/projects";
import { notFound } from "next/navigation";
import ProjectDetails from "./project-details";
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ project: string }>;
}): Promise<Metadata> {
  const { project: projectSlug } = await params;
  const project = getProject(projectSlug);

  if (!project) return {};

  return {
    title: project.title,
    description:
      project.description ??
      `Bekijk het project ${project.title} van Özad Elektrotechniek B.V.`,
  };
}

export default async function Project({
  params,
}: {
  params: Promise<{ project: string }>;
}) {
  const { project: projectSlug } = await params;
  const project = getProject(projectSlug);
  if (!project) {
    notFound();
  }

  return <ProjectDetails project={project} />;
}

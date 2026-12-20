import { getProject, projectPath, projects } from "@/content/projects";
import { pageMetadata } from "@/lib/metadata";
import { notFound } from "next/navigation";
import ProjectDetails from "./project-details";
import type { Metadata } from "next";

// Every project page is built ahead of time; other slugs return the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ project: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ project: string }>;
}): Promise<Metadata> {
  const { project: projectSlug } = await params;
  const project = getProject(projectSlug);

  if (!project) return {};

  return pageMetadata({
    title: project.title,
    description:
      project.description ??
      `Bekijk het project ${project.title} van Özad Elektrotechniek B.V.`,
    path: projectPath(project),
    image: project.image,
  });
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

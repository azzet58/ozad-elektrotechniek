import { getFeaturedProject } from "@/content/projects";
import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";
import { projectsSection } from "@/content/home";

export default function FeaturedProject() {
  const project = getFeaturedProject();

  if (!project) return null;

  return (
    <section className="bg-neutral-50 py-12 lg:py-24 2xl:pt-36 2xl:pb-24">
      <Container>
        <h2 className="mb-8 text-2xl font-bold md:text-3xl lg:mb-12 2xl:text-5xl">
          {projectsSection.featuredHeading}
        </h2>
      </Container>
      <Container wide>
        <ProjectCard project={project} variant="featured" priority />
      </Container>
    </section>
  );
}

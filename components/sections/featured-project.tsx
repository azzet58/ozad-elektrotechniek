import { getFeaturedProject } from "@/content/projects";
import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";

export default function FeaturedProject() {
  const project = getFeaturedProject();

  if (!project) return null;

  return (
    <section className="bg-neutral-50 py-12 lg:py-24 2xl:pt-36 2xl:pb-24">
      <Container>
        <div className="mb-8 items-center justify-between space-y-4 md:flex lg:mb-12">
          <h2 className="text-2xl font-bold md:text-3xl 2xl:text-5xl">
            Uitgelicht project
          </h2>
        </div>
      </Container>
      <Container wide>
        <ProjectCard project={project} variant="featured" priority />
      </Container>
    </section>
  );
}

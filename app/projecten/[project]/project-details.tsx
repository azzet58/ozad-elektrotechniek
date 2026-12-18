import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/layout/container";
import { PageBreadcrumb } from "@/components/layout/page-breadcrumb";
import { FadeIn } from "@/components/animations/fade-in";
import { TypingText } from "@/components/animations/typing-text";
import { ParallaxImage } from "@/components/animations/parallax-image";

type Detail = { label: string; value?: string | number };

/** A detail only when it has a value. */
function detail(label: string, value?: string | number): Detail[] {
  return value === undefined || value === "" ? [] : [{ label, value }];
}

/**
 * The project's details in three columns: who, what and where, when.
 * Columns without details are left out, so the rest move up instead of
 * leaving a gap.
 */
function getDetailColumns(project: Project) {
  return [
    [
      ...detail("Opdrachtgever", project.client),
      ...detail("Aannemer", project.contractor),
    ],
    [
      ...detail("Locatie", project.location),
      ...detail("Woningen", project.homes),
      ...detail("Appartementen", project.apartments),
      ...(project.stats ?? [])
        .filter((stat) => stat.label || stat.value)
        .map((stat) => ({ label: stat.label ?? "", value: stat.value })),
    ],
    [...detail("Looptijd", project.term)],
  ].filter((column) => column.length > 0);
}

export default function ProjectDetails({ project }: { project: Project }) {
  const detailColumns = getDetailColumns(project);

  return (
    <div data-nav-theme="light" className="py-24 lg:py-36">
      <Container>
        <PageBreadcrumb
          current={project.title}
          parents={[{ title: "Projecten", href: "/projecten" }]}
        />
        <FadeIn>
          <h1 className="font-heading mb-12 text-4xl text-black md:text-5xl 2xl:mb-24 2xl:text-7xl">
            {project.title}
          </h1>
          <div className="relative aspect-[4/4] overflow-hidden rounded-t-md md:aspect-[16/9] lg:aspect-[21/9] 2xl:aspect-[16/9]">
            <ParallaxImage
              src={project.image}
              alt={project.title}
              className="absolute inset-0 rounded-t-md object-cover"
              priority
            />
            {project.status && (
              <div className="absolute">
                <Badge className="rounded-none rounded-br-md bg-blue-600 p-1 2xl:p-2">
                  {project.status}
                </Badge>
              </div>
            )}
          </div>
          <div className="rounded-b-md bg-blue-600 p-4 lg:p-8 2xl:p-12">
            {detailColumns.length > 0 && (
              <div className="grid grid-cols-2 gap-x-4 text-xs md:grid-cols-3 md:text-sm lg:gap-x-8 lg:text-base 2xl:text-xl">
                {detailColumns.map((column, columnIndex) => (
                  <div key={columnIndex} className="space-y-12">
                    {column.map((detail, index) => (
                      <div key={index}>
                        <p className="text-neutral-300">{detail.label}</p>
                        {detail.value !== undefined && (
                          <p className="text-white">{detail.value}</p>
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            )}
            {project.description && (
              <p
                className={cn(
                  "text-lg text-white md:text-2xl 2xl:text-4xl",
                  detailColumns.length > 0 && "mt-12 lg:mt-24",
                )}
              >
                {project.description}
              </p>
            )}
          </div>
          {project.sections?.some(
            (section) => section.heading || section.paragraph || section.list,
          ) && (
            <div className="mx-auto mt-12 max-w-4xl space-y-12 font-medium text-neutral-500 md:mt-24 md:space-y-24 md:px-12 2xl:mt-36 2xl:px-0 2xl:text-2xl">
              {project.sections.map((section, index) => (
                <section key={index} className="space-y-4 2xl:space-y-8">
                  {section.heading && (
                    <h2 className="text-xl font-bold text-black md:text-2xl 2xl:text-4xl">
                      <TypingText text={section.heading} />
                    </h2>
                  )}
                  {section.paragraph && (
                    <FadeIn>
                      <p>{section.paragraph}</p>
                    </FadeIn>
                  )}
                  {section.list && (
                    <FadeIn>
                      <ul className="list-inside list-disc">
                        {section.list.map((item, listIndex) => (
                          <li key={listIndex}>{item}</li>
                        ))}
                      </ul>
                    </FadeIn>
                  )}
                </section>
              ))}
            </div>
          )}
          {project.sections?.some(
            (section) => section.images && section.images.length > 0,
          ) && (
            <div className="mt-12 md:mt-24 2xl:mt-36">
              {project.sections.map((section, sectionIndex) => (
                <div
                  key={sectionIndex}
                  className="mb-8 grid gap-4 md:grid-cols-2 lg:gap-8 2xl:gap-12"
                >
                  {section.images?.map((image, imageIndex) => (
                    <div key={imageIndex}>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-md 2xl:aspect-[4/4]">
                        <ParallaxImage
                          src={image}
                          alt={project.title}
                          className="absolute inset-0 rounded-md object-cover"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          )}
        </FadeIn>
      </Container>
    </div>
  );
}

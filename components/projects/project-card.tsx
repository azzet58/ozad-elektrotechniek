import Link from "next/link";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { projectPath, type Project } from "@/content/projects";

/**
 * Size differences between the places a project card appears:
 * the home page carousel, the featured project and the projects page.
 */
const variants = {
  carousel: {
    card: "lg:w-[500px] 2xl:w-[1024px]",
    image: "aspect-[4/4] md:aspect-[16/10] lg:aspect-[4/4]",
    badge: "lg:p-2",
    title: "text-lg",
  },
  featured: {
    card: "",
    image: "aspect-[4/3] md:aspect-[16/9] lg:aspect-[21/9]",
    badge: "lg:p-2",
    title: "text-lg",
  },
  list: {
    card: "",
    image: "aspect-[4/4] md:aspect-[16/9] lg:aspect-[21/9] 2xl:aspect-[16/9]",
    badge: "2xl:p-2",
    title: "text-xl",
  },
};

const figureClass =
  "text-sm whitespace-nowrap text-neutral-400 md:text-base lg:text-xl 2xl:text-3xl";

/** Photo with status badge, title, location and key figures; links to the project page. */
export function ProjectCard({
  project,
  variant,
  priority = false,
}: {
  project: Project;
  variant: keyof typeof variants;
  priority?: boolean;
}) {
  const styles = variants[variant];

  return (
    <article>
      {/* Block-level: Chromium paints no focus outline around an inline link
          that wraps a block. */}
      <Link href={projectPath(project)} className="group block">
        <div
          className={cn(
            "relative w-full overflow-hidden rounded-md",
            styles.card,
          )}
        >
          <div className={cn("relative", styles.image)}>
            <Image
              src={project.image}
              fill
              alt={project.title}
              className="object-cover transition-transform duration-800 group-hover:scale-105"
              priority={priority}
            />
            {project.status && (
              <div className="absolute">
                <Badge
                  className={cn(
                    "rounded-none rounded-br-md bg-blue-600 p-1",
                    styles.badge,
                  )}
                >
                  {project.status}
                </Badge>
              </div>
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent"></div>
          <div className="absolute bottom-0 left-0 h-1 w-full origin-left scale-x-0 bg-blue-600 transition-transform duration-800 group-hover:scale-x-100" />
          <div className="absolute bottom-0 p-4 lg:space-y-1 2xl:space-y-2 2xl:p-8">
            <h2
              className={cn(
                "font-medium text-white transition-colors duration-400 group-hover:text-blue-600 md:text-2xl lg:text-3xl 2xl:text-5xl",
                styles.title,
              )}
            >
              {project.title}
            </h2>
            <ul className="flex flex-wrap items-center gap-x-2 gap-y-0 md:gap-3 2xl:items-end 2xl:gap-4">
              {project.location && (
                <li className="whitespace-nowrap text-neutral-400 md:text-lg lg:text-2xl 2xl:text-4xl">
                  {project.location}
                </li>
              )}
              {!!project.homes && (
                <li className={figureClass}>
                  <span className="font-bold">{project.homes}</span>{" "}
                  <span className="font-semibold">Woningen</span>
                </li>
              )}
              {!!project.apartments && (
                <li className={figureClass}>
                  <span className="font-bold">{project.apartments}</span>{" "}
                  <span className="font-semibold">Appartementen</span>
                </li>
              )}
              {project.stats?.map((stat, index) => (
                <li key={index} className={figureClass}>
                  {stat.value && (
                    <span className="font-bold">{stat.value} </span>
                  )}
                  <span className="font-semibold">{stat.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Link>
    </article>
  );
}

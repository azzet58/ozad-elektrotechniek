"use client";

import { projects } from "@/content/projects";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";
import { useIsDesktop } from "@/lib/use-is-desktop";

// The home page shows the first 3 projects; the rest are on /projecten.
const HOME_PROJECT_COUNT = 3;

/** Home page project row; on desktop it slides sideways while scrolling. */
export default function ProjectsCarousel() {
  const containerRef = useRef(null);
  const isDesktop = useIsDesktop();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    isDesktop ? ["0%", "-40%"] : ["0%", "0%"],
  );

  return (
    <section className="bg-neutral-50 pt-0 pb-12 lg:pt-0 lg:pb-24 2xl:pt-0 2xl:pb-36">
      <Container wide>
        <div className="mb-8 items-center justify-between space-y-4 md:flex lg:mb-12">
          <h2 className="text-xl font-bold md:text-2xl 2xl:text-4xl">
            Projecten
          </h2>
          <Link
            href="/projecten"
            className="flex items-center gap-1 text-xs font-bold hover:text-neutral-600 md:text-sm lg:gap-2 2xl:text-lg"
          >
            Bekijk alle projecten <ArrowRight className="size-3 md:size-4" />
          </Link>
        </div>
      </Container>
      <div ref={containerRef} className="overflow-hidden">
        <motion.div
          style={{ x }}
          className="flex flex-col gap-4 bg-neutral-50 pr-4 pl-4 will-change-transform md:pr-8 md:pl-8 lg:flex-row lg:pl-64"
        >
          {projects.slice(0, HOME_PROJECT_COUNT).map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              variant="carousel"
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

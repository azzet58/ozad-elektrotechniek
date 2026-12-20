"use client";

import { getHomeProjects } from "@/content/projects";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { ProjectCard } from "@/components/projects/project-card";
import { useIsDesktop } from "@/lib/use-is-desktop";
import { usePrefersReducedMotion } from "@/lib/use-prefers-reduced-motion";
import { cn } from "@/lib/utils";
import { projectsSection } from "@/content/home";

/**
 * Home page project row; on desktop it slides sideways while scrolling. With
 * reduced motion it stands still and scrolls sideways by itself instead, so
 * every project stays reachable.
 */
export default function ProjectsCarousel() {
  const containerRef = useRef(null);
  const isDesktop = useIsDesktop();
  const reduced = usePrefersReducedMotion() === true;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const x = useTransform(
    scrollYProgress,
    [0, 1],
    isDesktop && !reduced ? ["0%", "-40%"] : ["0%", "0%"],
  );

  return (
    <section className="bg-neutral-50 pb-12 lg:pb-24 2xl:pb-36">
      <Container wide>
        <div className="mb-8 items-center justify-between space-y-4 md:flex lg:mb-12">
          <h2 className="text-xl font-bold md:text-2xl 2xl:text-4xl">
            {projectsSection.heading}
          </h2>
          <Link
            href="/projecten"
            className="flex items-center gap-1 text-xs font-bold hover:text-neutral-600 md:text-sm lg:gap-2 2xl:text-lg"
          >
            {projectsSection.linkLabel}{" "}
            <ArrowRight className="size-3 md:size-4" />
          </Link>
        </div>
      </Container>
      <div
        ref={containerRef}
        // -my-1 py-1: the clip edge lies 4px beyond the cards, so their focus
        // outline shows; the layout does not move.
        className={cn(
          "-my-1 py-1",
          reduced ? "overflow-x-auto" : "overflow-hidden",
        )}
      >
        <motion.div
          style={{ x }}
          className="flex flex-col gap-4 bg-neutral-50 px-4 will-change-transform md:px-8 lg:flex-row lg:pl-64"
        >
          {getHomeProjects().map((project) => (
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

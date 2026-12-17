"use client";

import { useState } from "react";
import { projects } from "@/content/projects";
import { FadeIn } from "@/components/animations/fade-in";
import { Container } from "@/components/layout/container";
import { PageBreadcrumb } from "@/components/layout/page-breadcrumb";
import { ProjectCard } from "@/components/projects/project-card";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

const PROJECTS_PER_PAGE = 9;

export default function ProjectsList() {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
  const start = (currentPage - 1) * PROJECTS_PER_PAGE;
  const visibleProjects = projects.slice(start, start + PROJECTS_PER_PAGE);

  return (
    <div data-nav-theme="light" className="py-24 lg:py-36">
      <Container>
        <PageBreadcrumb current="Projecten" />
        <FadeIn>
          <h1 className="font-heading mb-12 text-4xl md:text-5xl 2xl:mb-24 2xl:text-7xl">
            Projecten
          </h1>
        </FadeIn>
        <div className="flex flex-col gap-4 overflow-hidden lg:gap-8 2xl:gap-12">
          {visibleProjects.map((project, index) => (
            <FadeIn key={project.slug}>
              <ProjectCard
                project={project}
                variant="list"
                priority={index === 0}
              />
            </FadeIn>
          ))}
        </div>
        <Pagination className="mt-12 md:mt-24">
          <PaginationContent className="@container flex w-full justify-between">
            <PaginationItem className={currentPage === 1 ? "invisible" : ""}>
              <PaginationPrevious
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className={`${
                  currentPage === 1
                    ? "pointer-events-none opacity-50"
                    : "cursor-pointer"
                } font-bold hover:bg-transparent hover:text-neutral-600 xl:text-base 2xl:text-lg`}
              />
            </PaginationItem>

            <div className="flex gap-2 2xl:gap-4">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                (page) => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      onClick={() => setCurrentPage(page)}
                      isActive={currentPage === page}
                      className={`cursor-pointer rounded-full text-xs md:text-sm lg:text-base xl:p-5 xl:text-lg 2xl:text-xl ${
                        currentPage === page
                          ? "bg-blue-600 font-bold text-white hover:bg-blue-700 hover:text-white"
                          : ""
                      }`}
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ),
              )}
            </div>

            <PaginationItem
              className={currentPage === totalPages ? "invisible" : ""}
            >
              <PaginationNext
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                className={`${
                  currentPage === totalPages
                    ? "pointer-events-none opacity-50"
                    : "cursor-pointer"
                } font-bold hover:bg-transparent hover:text-neutral-600 xl:text-base 2xl:text-lg`}
              />
            </PaginationItem>
          </PaginationContent>
        </Pagination>
      </Container>
    </div>
  );
}

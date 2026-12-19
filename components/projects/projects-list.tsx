"use client";

import { useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { projects } from "@/content/projects";
import { projectsPage } from "@/content/pages";
import { FadeIn } from "@/components/animations/fade-in";
import { PageLayout } from "@/components/layout/page-layout";
import { ProjectCard } from "@/components/projects/project-card";
import { jumpTo } from "@/components/layout/smooth-scroll";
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
  const listRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  // A new page starts at its first project, not at the pagination below.
  // Focus moves to the list too, so screen readers and the Tab key continue
  // from the new projects.
  const goToPage = (page: number) => {
    setCurrentPage(page);
    jumpTo(listRef.current, lenis);
    listRef.current?.focus({ preventScroll: true });
  };

  const totalPages = Math.ceil(projects.length / PROJECTS_PER_PAGE);
  const start = (currentPage - 1) * PROJECTS_PER_PAGE;
  const visibleProjects = projects.slice(start, start + PROJECTS_PER_PAGE);

  return (
    <PageLayout title={projectsPage.title}>
      <div
        ref={listRef}
        tabIndex={-1}
        className="flex flex-col gap-4 overflow-hidden outline-none lg:gap-8 2xl:gap-12"
      >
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
              onClick={() => goToPage(Math.max(1, currentPage - 1))}
              className={`${
                currentPage === 1
                  ? "pointer-events-none opacity-50"
                  : "cursor-pointer"
              } font-bold hover:bg-transparent hover:text-neutral-600 xl:text-base 2xl:text-lg`}
            />
          </PaginationItem>

          <div className="flex gap-2 2xl:gap-4">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <PaginationItem key={page}>
                <PaginationLink
                  onClick={() => goToPage(page)}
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
            ))}
          </div>

          <PaginationItem
            className={currentPage === totalPages ? "invisible" : ""}
          >
            <PaginationNext
              onClick={() => goToPage(Math.min(totalPages, currentPage + 1))}
              className={`${
                currentPage === totalPages
                  ? "pointer-events-none opacity-50"
                  : "cursor-pointer"
              } font-bold hover:bg-transparent hover:text-neutral-600 xl:text-base 2xl:text-lg`}
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </PageLayout>
  );
}

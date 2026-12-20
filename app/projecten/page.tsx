import ProjectsList from "@/components/projects/projects-list";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Projecten",
  description:
    "Bekijk de uitgevoerde projecten van Özad Elektrotechniek B.V. in nieuwbouw, utiliteitsbouw en renovatie door heel Nederland.",
  path: "/projecten",
});

export default function Projects() {
  return <ProjectsList />;
}

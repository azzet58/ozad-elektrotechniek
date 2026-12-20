import type { MetadataRoute } from "next";
import { company } from "@/content/site";
import { projectPath, projects } from "@/content/projects";

// Pages for search engines. The disclaimer and privacy pages are left out
// on purpose: they are marked noindex.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/projecten", "/over-ons", "/vacatures", "/contact"];
  const projectPages = projects.map(projectPath);

  return [...pages, ...projectPages].map((path) => ({
    url: path === "/" ? company.url : `${company.url}${path}`,
  }));
}

import type { Metadata } from "next";
import { company } from "@/content/site";

/** Open Graph fields shared by every page. */
export const sharedOpenGraph = {
  siteName: company.name,
  locale: "nl_NL",
  type: "website",
} as const;

/**
 * Metadata for one page: browser title (the root layout adds
 * " | Özad Elektrotechniek"), description, canonical URL and the title,
 * description and image shown when the page is shared on social media.
 * Without a description the page keeps the site's default description
 * (a `description: undefined` key would remove it).
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
}: {
  title: string;
  description?: string;
  path: string;
  image?: string;
}): Metadata {
  return {
    title,
    ...(description && { description }),
    alternates: { canonical: path },
    openGraph: {
      ...sharedOpenGraph,
      title: `${title} | ${company.name}`,
      description,
      url: path,
      images: image ? [image] : undefined,
    },
  };
}

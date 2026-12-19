import { cn } from "@/lib/utils";
import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

/**
 * "Home > ... > current page" trail at the top of each subpage.
 * `dark` is for pages with a black background (Over ons).
 */
export function PageBreadcrumb({
  current,
  parents = [],
  dark = false,
}: {
  current: string;
  parents?: { title: string; href: string }[];
  dark?: boolean;
}) {
  const trail = [{ title: "Home", href: "/" }, ...parents];

  return (
    <Breadcrumb className="mb-4 lg:mb-6">
      <BreadcrumbList
        className={cn(
          "text-xs md:text-sm 2xl:text-base",
          dark && "text-neutral-400",
        )}
      >
        {trail.map((item) => (
          <Fragment key={item.href}>
            <BreadcrumbItem>
              <BreadcrumbLink
                href={item.href}
                className={dark ? "hover:text-white" : undefined}
              >
                {item.title}
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </Fragment>
        ))}
        <BreadcrumbItem>
          <BreadcrumbPage className={dark ? "text-white" : undefined}>
            {current}
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

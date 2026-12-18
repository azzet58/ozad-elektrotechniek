import { cn } from "@/lib/utils";

/**
 * The site's content width and side padding; every page and section uses
 * it, so content lines up with the menu. `wide` is used by the home page
 * project blocks, which run wider than the rest of the page. The widths are
 * set in app/globals.css (--container-site, --container-site-wide).
 */
export function Container({
  wide = false,
  className,
  children,
}: {
  wide?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto px-4 md:px-8",
        wide ? "max-w-site-wide" : "max-w-site",
        className,
      )}
    >
      {children}
    </div>
  );
}

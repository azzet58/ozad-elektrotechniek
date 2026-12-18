import { cn } from "@/lib/utils";

/**
 * The site's content width and side padding; pages and sections use it,
 * so content lines up with the menu. The home About and Careers sections
 * line up through --site-edge instead, so their photos can run wider.
 * `wide` is used by the home page project blocks, which run wider than the
 * rest of the page. The widths are set in app/globals.css
 * (--container-site, --container-site-wide).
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

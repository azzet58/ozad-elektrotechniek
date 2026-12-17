import { cn } from "@/lib/utils";

/**
 * The site's content width and side padding. `wide` is used by the home
 * page project blocks, which run wider than the rest of the page.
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
        wide ? "max-w-[2200px]" : "max-w-[1700px]",
        className,
      )}
    >
      {children}
    </div>
  );
}

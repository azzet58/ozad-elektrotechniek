import { cn } from "@/lib/utils";

/**
 * A centred column of running text (Over ons, legal pages, 404, project
 * texts). Links and bullet lists inside it are styled automatically, so the
 * text itself needs no classes.
 */
export function Prose({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto max-w-4xl space-y-12 font-medium text-neutral-500 md:px-12 2xl:space-y-24 2xl:px-0 2xl:text-2xl",
        "[&_a]:text-blue-600 [&_a]:transition-colors [&_a]:hover:text-black [&_ul]:list-inside [&_ul]:list-disc",
        className,
      )}
    >
      {children}
    </div>
  );
}

/** A heading in a Prose column. */
export function ProseHeading({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      className={cn(
        "text-xl font-bold text-black md:text-2xl 2xl:text-4xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}

/** A block of a Prose column: an optional heading and its paragraphs. */
export function ProseSection({
  heading,
  children,
}: {
  heading?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="space-y-4 2xl:space-y-8">
      {heading && <ProseHeading>{heading}</ProseHeading>}
      {children}
    </section>
  );
}

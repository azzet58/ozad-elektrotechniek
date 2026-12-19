import { cn } from "@/lib/utils";
import { FadeIn } from "@/components/animations/fade-in";
import { processSection, processSteps } from "@/content/services";

/**
 * "Onze werkwijze": numbered steps (content/services.ts). Place it inside
 * a Container; `dark` is for black backgrounds (Over ons).
 * The steps run down the page, number beside the text from md. From xl
 * they share one row, but only while there are at most five (enough width
 * per step); more steps stay a list. Either way no step is left on a row
 * of its own.
 */
const MAX_STEPS_IN_ROW = 5;
export default function Process({
  dark = false,
  className,
}: {
  dark?: boolean;
  className?: string;
}) {
  const inRow = processSteps.length <= MAX_STEPS_IN_ROW;

  return (
    <section className={className}>
      <FadeIn>
        <h2
          className={cn(
            "mb-8 text-2xl font-bold md:text-3xl lg:mb-12 2xl:mb-24 2xl:text-5xl",
            dark && "text-white",
          )}
        >
          {processSection.heading}
        </h2>
      </FadeIn>
      <ol
        className={cn(
          "grid gap-8 2xl:gap-12",
          inRow && "xl:auto-cols-fr xl:grid-flow-col",
        )}
      >
        {processSteps.map((step, index) => (
          <li key={step.title}>
            <FadeIn
              delay={index * 0.15}
              className={cn(
                "border-t pt-6 md:flex md:gap-x-8 2xl:pt-8",
                inRow && "xl:block",
                dark ? "border-neutral-800" : "border-neutral-200",
              )}
            >
              {/* The list itself tells screen readers the order. */}
              <span
                aria-hidden
                className={cn(
                  "font-heading block text-3xl text-blue-600 md:min-w-[2ch] md:text-4xl 2xl:text-6xl",
                  inRow && "xl:mb-4 2xl:mb-8",
                )}
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="max-w-3xl space-y-2 2xl:space-y-4">
                <h3
                  className={cn(
                    "text-lg font-bold md:text-xl",
                    // One size smaller in the row, so long words such as
                    // "Werkvoorbereiding" fit a fifth of the width.
                    inRow ? "2xl:text-2xl" : "2xl:text-3xl",
                    dark && "text-white",
                  )}
                >
                  {step.title}
                </h3>
                <p
                  className={cn(
                    "font-medium 2xl:text-xl",
                    dark ? "text-neutral-400" : "text-neutral-500",
                  )}
                >
                  {step.description}
                </p>
              </div>
            </FadeIn>
          </li>
        ))}
      </ol>
    </section>
  );
}

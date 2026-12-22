import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Counter } from "@/components/ui/counter";
import { stats } from "@/content/home";
import { certificates } from "@/content/site";
import { cn } from "@/lib/utils";

// Height of the logos at the largest size (2xl:h-16); next/image uses it to
// choose the file size.
const LOGO_HEIGHT = 64;

/**
 * Key figures with the certification logos beneath them, below "Over ons".
 * Content: content/home.ts (`stats`) and content/site.ts (`certificates`).
 *
 * Any number of either works. Figures: two columns on phones; from md as
 * many as fit share a row (at least seven rem each, twelve at 2xl), the rest
 * wrap. Logos: one row that wraps when full. Incomplete rows are centred. An
 * empty list leaves out its row and the divider; with both empty the section
 * is left out.
 */
export default function StatsCertificates() {
  if (stats.length === 0 && certificates.length === 0) return null;

  return (
    <section
      aria-label="Cijfers en certificeringen"
      className="mb-12 border-y border-neutral-200 bg-neutral-50 py-8 md:py-10 2xl:mb-24 2xl:py-16"
    >
      <Container>
        {stats.length > 0 && (
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-8 text-center">
            {stats.map((stat) => (
              <li
                key={stat.label}
                className="basis-[calc(50%-0.75rem)] md:min-w-28 md:flex-1 md:basis-0 md:space-y-1 2xl:min-w-48 2xl:space-y-2"
              >
                <p className="font-heading text-3xl md:text-4xl 2xl:text-6xl">
                  <Counter to={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs font-medium md:text-sm 2xl:text-xl">
                  {stat.label}
                </p>
              </li>
            ))}
          </ul>
        )}
        {certificates.length > 0 && (
          <ul
            className={cn(
              "flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-16 2xl:gap-x-24",
              stats.length > 0 &&
                "mt-8 border-t border-neutral-200 pt-8 2xl:mt-12 2xl:pt-12",
            )}
          >
            {certificates.map((logo) => (
              <li key={logo.src}>
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={Math.round((LOGO_HEIGHT * logo.width) / logo.height)}
                  height={LOGO_HEIGHT}
                  className="h-10 w-auto md:h-12 2xl:h-16"
                />
              </li>
            ))}
          </ul>
        )}
      </Container>
    </section>
  );
}

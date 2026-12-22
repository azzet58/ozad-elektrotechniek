import CertificatesStrip from "@/components/sections/certificates-strip";
import { Container } from "@/components/layout/container";
import { Counter } from "@/components/ui/counter";
import { stats } from "@/content/home";
import { certificates } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Key figures with the moving certification logos beneath them, below
 * "Over ons". Content: content/home.ts (`stats`) and content/site.ts
 * (`certificates`).
 *
 * The figures keep to the content width, the logo strip runs the full width
 * and brings its own space above and below. Any number of figures works: two
 * columns on phones; from md as many as fit share a row (at least seven rem
 * each, twelve at 2xl), the rest wrap, centred. An empty list leaves out its
 * row; with both empty the section is left out.
 */
export default function StatsCertificates() {
  if (stats.length === 0 && certificates.length === 0) return null;

  return (
    <section
      aria-label="Cijfers en certificeringen"
      className="mb-12 border-y border-neutral-200 bg-neutral-50 2xl:mb-24"
    >
      {stats.length > 0 && (
        <Container
          className={cn(
            "py-8 md:py-10 2xl:py-16",
            certificates.length > 0 && "pb-4 md:pb-2 2xl:pb-6",
          )}
        >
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
        </Container>
      )}
      {certificates.length > 0 && <CertificatesStrip />}
    </section>
  );
}

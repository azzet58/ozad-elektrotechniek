import { Container } from "@/components/layout/container";
import { FadeIn } from "@/components/animations/fade-in";
import { services, servicesSection } from "@/content/services";

// Content: content/services.ts. Phones and tablets: one service under the
// other. From lg: side by side, as many columns as fit at a readable width
// (at least 16rem each), so three services share one row.
export default function Services() {
  return (
    <section
      id={servicesSection.id}
      className="pb-12 lg:pt-12 lg:pb-24 2xl:pb-36"
    >
      <Container>
        <FadeIn>
          <h2 className="mb-8 text-2xl font-bold md:text-3xl lg:mb-12 2xl:mb-24 2xl:text-5xl">
            {servicesSection.heading}
          </h2>
        </FadeIn>
        <ul className="grid gap-12 lg:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))] lg:gap-x-12 2xl:gap-x-24">
          {services.map((service, index) => (
            <li key={service.title}>
              <FadeIn
                delay={index * 0.15}
                className="space-y-4 border-t border-neutral-200 pt-6 lg:pt-8 2xl:space-y-8 2xl:pt-12"
              >
                <h3 className="text-xl font-bold md:text-2xl 2xl:text-4xl">
                  {service.title}
                </h3>
                <p className="font-medium text-neutral-500 2xl:text-2xl">
                  {service.description}
                </p>
                {service.items && service.items.length > 0 && (
                  <ul className="list-disc space-y-1 pl-5 font-medium text-neutral-500 marker:text-blue-600 2xl:space-y-2 2xl:text-2xl">
                    {service.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </FadeIn>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

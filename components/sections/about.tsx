import { Counter } from "@/components/ui/counter";
import { FadeIn } from "@/components/animations/fade-in";
import { TypingText } from "@/components/animations/typing-text";
import { ParallaxImage } from "@/components/animations/parallax-image";
import { Container } from "@/components/layout/container";
import { about } from "@/content/home";

// Text, image and figures: content/home.ts (`about`).
export default function About() {
  return (
    <section
      data-nav-theme="dark"
      className="relative pt-12 pb-12 md:pt-24 md:pb-24 lg:py-36 2xl:py-64"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-24 2xl:gap-48">
          <div className="space-y-12 2xl:space-y-24">
            <h2 className="text-3xl font-bold md:text-4xl 2xl:text-5xl">
              <TypingText text={about.heading} />
            </h2>
            <FadeIn>
              <p className="font-medium text-neutral-500 2xl:text-2xl">
                {about.text}
              </p>
            </FadeIn>
            {/* Two columns, or four where the text runs full width (md);
                never an uneven 3 + 1. */}
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4 lg:grid-cols-2 2xl:gap-y-12">
              {about.stats.map((stat) => (
                <div key={stat.label} className="md:space-y-1 2xl:space-y-2">
                  <h3 className="font-heading text-3xl md:text-4xl 2xl:text-6xl">
                    <Counter to={stat.value} suffix={stat.suffix} />
                  </h3>
                  <p className="text-xs font-medium md:text-sm 2xl:text-xl">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
          <div>
            {/* From lg the photo is positioned against the section, so its
                height follows the text; its right edge is the content edge
                (--site-edge in app/globals.css). */}
            <div className="relative h-64 w-full overflow-hidden rounded-md sm:h-80 md:h-96 lg:absolute lg:top-24 lg:right-(--site-edge) lg:h-3/4 lg:w-[calc(min(100%,var(--container-site))*0.45)] 2xl:top-36">
              <ParallaxImage
                src={about.image.src}
                alt={about.image.alt}
                className="absolute inset-0 object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

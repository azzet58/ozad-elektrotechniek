import { Counter } from "@/components/ui/counter";
import { FadeIn } from "@/components/animations/fade-in";
import { TypingText } from "@/components/animations/typing-text";
import { ParallaxImage } from "@/components/animations/parallax-image";
import { about } from "@/content/home";

// Text, image and figures: content/home.ts (`about`).
// Phones and tablets: text, then the photo. From lg the section is split
// in two halves of the window: the text keeps to the content width
// (--site-edge, app/globals.css), the photo runs to near the window edge.
// The photo's height follows the text.
export default function About() {
  return (
    <section
      data-nav-theme="dark"
      className="@container grid gap-12 py-12 md:py-24 lg:grid-cols-2 lg:gap-x-24 lg:py-0 2xl:gap-x-48"
    >
      <div className="space-y-12 px-4 md:px-8 lg:py-36 lg:pr-0 lg:pl-(--site-edge) 2xl:space-y-24 2xl:py-64">
        <h2 className="text-3xl font-bold md:text-4xl 2xl:text-5xl">
          <TypingText text={about.heading} />
        </h2>
        <FadeIn>
          <p className="font-medium text-neutral-500 2xl:text-2xl">
            {about.text}
          </p>
        </FadeIn>
        {/* Five figures: two columns on phones (2 + 2 + 1), one row where
            the text runs full width (md), three columns beside the photo
            (lg, 3 + 2). */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-5 lg:grid-cols-3 2xl:gap-y-12">
          {about.stats.map((stat) => (
            <div key={stat.label} className="md:space-y-1 2xl:space-y-2">
              <p className="font-heading text-3xl md:text-4xl 2xl:text-6xl">
                <Counter to={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-xs font-medium md:text-sm 2xl:text-xl">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div className="relative mx-4 h-64 overflow-hidden rounded-md sm:h-80 md:mx-8 md:h-96 lg:mt-24 lg:mb-16 lg:ml-0 lg:h-auto 2xl:mt-36 2xl:mb-32">
        <ParallaxImage
          src={about.image.src}
          alt={about.image.alt}
          className="absolute inset-0 object-cover"
          // Drawn at most about 72% of the window wide from lg (measured
          // with the parallax height), the full width below.
          sizes="(min-width: 1024px) 75vw, 100vw"
        />
      </div>
    </section>
  );
}

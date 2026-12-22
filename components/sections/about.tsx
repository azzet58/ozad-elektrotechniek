import { FadeIn } from "@/components/animations/fade-in";
import { TypingText } from "@/components/animations/typing-text";
import { ParallaxImage } from "@/components/animations/parallax-image";
import { about } from "@/content/home";

// Text and image: content/home.ts (`about`).
// Phones and tablets: text, then the photo. From lg the section is split
// in two halves of the window: the text keeps to the content width
// (--site-edge, app/globals.css), the photo runs to near the window edge.
// The photo keeps a minimum height, with the text centred beside it; a text
// that needs more room makes the photo taller.
export default function About() {
  return (
    <section
      data-nav-theme="dark"
      className="@container grid gap-12 py-12 md:py-24 lg:grid-cols-2 lg:gap-x-24 lg:py-0 2xl:gap-x-48"
    >
      <div className="space-y-12 px-4 md:px-8 lg:self-center lg:py-36 lg:pr-0 lg:pl-(--site-edge) 2xl:space-y-24 2xl:py-64">
        <h2 className="text-3xl font-bold md:text-4xl 2xl:text-5xl">
          <TypingText text={about.heading} />
        </h2>
        <FadeIn>
          <p className="font-medium text-neutral-500 2xl:text-2xl">
            {about.text}
          </p>
        </FadeIn>
      </div>
      <div className="relative mx-4 h-64 overflow-hidden rounded-md sm:h-80 md:mx-8 md:h-96 lg:mt-24 lg:mb-16 lg:ml-0 lg:h-auto lg:min-h-172 xl:min-h-150 2xl:mt-36 2xl:mb-32 2xl:min-h-244">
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

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { ParallaxImage } from "@/components/animations/parallax-image";
import { Container } from "@/components/layout/container";
import { careers } from "@/content/home";

// Text and image: content/home.ts (`careers`).
// Phones: photo, then the blue panel with the text, overlapping the photo's
// bottom edge; heights follow the content. From md: photo left (from the
// content edge, --site-edge in app/globals.css), panel right.
export default function Careers() {
  return (
    <section className="relative pt-12 md:py-24 lg:py-36 2xl:py-64">
      <Container>
        <div className="grid md:grid-cols-2 md:gap-36 lg:gap-48 2xl:gap-80">
          <div>
            <div className="relative h-46 overflow-hidden rounded-md sm:h-72 md:absolute md:top-24 md:right-[calc(50%_-_2rem)] md:left-(--site-edge) md:h-3/4 2xl:top-46">
              <ParallaxImage
                src={careers.image.src}
                alt={careers.image.alt}
                className="absolute inset-0 object-cover"
              />
            </div>
          </div>
          <div className="z-10 -mx-4 -mt-12 min-w-0 space-y-12 bg-blue-600/90 px-4 pt-14 pb-12 md:mx-0 md:mt-0 md:space-y-36 md:bg-transparent md:p-0 2xl:space-y-64">
            <FadeIn>
              <h2 className="text-4xl leading-tight font-bold text-white md:pt-12 2xl:text-7xl">
                {careers.heading}
              </h2>
            </FadeIn>
            <FadeIn>
              <Button
                asChild
                className="cursor-pointer rounded-full bg-white p-4 text-xs font-bold text-black hover:bg-neutral-100 md:text-sm 2xl:p-6 2xl:text-lg"
              >
                <Link href={careers.buttonHref}>
                  <span className="flex items-center gap-1 lg:gap-2">
                    {careers.buttonLabel}{" "}
                    <ArrowRight className="size-3 md:size-4" />
                  </span>
                </Link>
              </Button>
            </FadeIn>
          </div>
          <div className="absolute right-0 bottom-0 hidden h-9/10 w-1/2 rounded-tl-md bg-blue-600/90 md:block"></div>
        </div>
      </Container>
    </section>
  );
}

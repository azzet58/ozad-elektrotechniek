import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { ParallaxImage } from "@/components/animations/parallax-image";
import { careers } from "@/content/home";

// Text and image: content/home.ts (`careers`).
// One grid; the photo and the blue panel share a cell edge so they overlap
// slightly (the panel is see-through). Phones: photo, then the panel over
// the photo's bottom edge (the 3rem middle row). From md: photo in the
// left half of the window, from near the window edge to 2rem past the
// middle; panel in the right half, its text keeping to the content width
// (--site-edge, app/globals.css). Heights follow the text.
export default function Careers() {
  return (
    <section className="@container grid grid-rows-[auto_3rem_auto] pt-12 md:grid-cols-[1fr_2rem_calc(50%_-_2rem)] md:grid-rows-[auto] 2xl:pt-26">
      <div className="relative col-start-1 row-start-1 row-end-3 mx-4 h-46 overflow-hidden rounded-md sm:h-72 md:col-end-3 md:row-end-2 md:mt-12 md:mr-0 md:mb-8 md:ml-8 md:h-auto lg:mb-12 2xl:my-20">
        <ParallaxImage
          src={careers.image.src}
          alt={careers.image.alt}
          className="absolute inset-0 object-cover"
        />
      </div>
      <div className="z-10 col-start-1 row-start-2 row-end-4 min-w-0 space-y-12 bg-blue-600/90 px-4 pt-14 pb-12 [--focus-color:var(--color-white)] md:col-start-2 md:col-end-4 md:row-start-1 md:row-end-2 md:space-y-36 md:rounded-tl-md md:pt-24 md:pr-(--site-edge) md:pb-24 md:pl-18 lg:pt-36 lg:pb-36 lg:pl-24 2xl:space-y-64 2xl:pt-50 2xl:pb-64 2xl:pl-40">
        <FadeIn>
          <h2 className="text-4xl leading-tight font-bold text-white 2xl:text-7xl">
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
    </section>
  );
}

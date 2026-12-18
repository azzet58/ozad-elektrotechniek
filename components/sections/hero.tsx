import { HeroTitle } from "@/components/animations/hero-title";
import { Container } from "@/components/layout/container";
import { hero } from "@/content/home";

// At least half the screen high (the full screen from lg); a longer title
// makes it taller instead of being cut off.
export default function Hero() {
  return (
    <section
      data-nav-theme="dark"
      className="relative flex min-h-[50vh] w-full overflow-hidden lg:min-h-screen"
    >
      <video
        src={hero.video}
        poster={hero.poster}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent"></div>
      <Container className="flex w-full">
        <div className="relative z-10 flex max-w-5xl items-end pt-28 pb-12 md:max-w-lg lg:max-w-2xl lg:pb-24 2xl:max-w-5xl 2xl:pb-36">
          <HeroTitle>
            <h1 className="font-heading text-4xl leading-tight text-white md:text-5xl lg:text-6xl 2xl:text-8xl">
              {hero.title.before}{" "}
              <span className="text-blue-600">{hero.title.highlight}</span>{" "}
              {hero.title.after}
            </h1>
          </HeroTitle>
        </div>
      </Container>
    </section>
  );
}

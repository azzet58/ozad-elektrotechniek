import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import FeaturedProject from "@/components/sections/FeaturedProject";
import Projects from "@/components/sections/Projects";
import Services from "@/components/sections/Careers";
import { FadeIn } from "@/components/animations/fade-in";

// Title and description: the site defaults in app/layout.tsx.

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <FadeIn>
        <FeaturedProject />
        <Projects />
      </FadeIn>
      <Services />
    </>
  );
}

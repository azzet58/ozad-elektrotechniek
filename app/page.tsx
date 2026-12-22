import Hero from "@/components/sections/hero";
import About from "@/components/sections/about";
import StatsCertificates from "@/components/sections/stats-certificates";
import Services from "@/components/sections/services";
import FeaturedProject from "@/components/sections/featured-project";
import ProjectsCarousel from "@/components/sections/projects-carousel";
import Careers from "@/components/sections/careers";
import { FadeIn } from "@/components/animations/fade-in";
import type { Metadata } from "next";

// Title, description and sharing tags: the site defaults in app/layout.tsx.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <StatsCertificates />
      <Services />
      <FadeIn>
        <FeaturedProject />
        <ProjectsCarousel />
      </FadeIn>
      <Careers />
    </>
  );
}

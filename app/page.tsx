import Hero from "@/components/sections/hero";
import CertificatesStrip from "@/components/sections/certificates-strip";
import About from "@/components/sections/about";
import Services from "@/components/sections/services";
import FeaturedProject from "@/components/sections/featured-project";
import ProjectsCarousel from "@/components/sections/projects-carousel";
import Careers from "@/components/sections/careers";
import { FadeIn } from "@/components/animations/fade-in";
import { certificates } from "@/content/site";
import type { Metadata } from "next";

// Title, description and sharing tags: the site defaults in app/layout.tsx.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      {/* Left out when content/site.ts lists no certification logos. */}
      {certificates.length > 0 && <CertificatesStrip />}
      <About />
      <Services />
      <FadeIn>
        <FeaturedProject />
        <ProjectsCarousel />
      </FadeIn>
      <Careers />
    </>
  );
}

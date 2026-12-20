import { PageLayout } from "@/components/layout/page-layout";
import { Prose, ProseHeading } from "@/components/layout/prose";
import { ImageGrid } from "@/components/layout/image-grid";
import Process from "@/components/sections/process";
import { FadeIn } from "@/components/animations/fade-in";
import { TypingText } from "@/components/animations/typing-text";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { aboutPage } from "@/content/pages";

export const metadata: Metadata = pageMetadata({
  title: "Over Ons",
  description:
    "Maak kennis met Özad Elektrotechniek B.V. Met jarenlange ervaring en meer dan 2.000 woningen opgeleverd, leveren wij betrouwbare elektrotechnische oplossingen.",
  path: "/over-ons",
});

// Text and photos: content/pages.ts (`aboutPage`). The headings and
// paragraphs appear one after another, each a little later than the one
// before. The delay stops growing at MAX_DELAY (today's last paragraph), so
// added text does not make the later blocks wait longer and longer.
const STEP = 0.3;
const MAX_DELAY = 1.2;

export default function About() {
  let step = 0;
  const nextDelay = () => Math.min(step++ * STEP, MAX_DELAY);

  return (
    <PageLayout title={aboutPage.title} breadcrumb="Over ons" dark textPage>
      <Prose className="mb-12 text-neutral-400 md:mb-24 2xl:mb-36">
        {aboutPage.sections.map((section) => {
          const headingDelay = nextDelay();
          return (
            <section key={section.heading} className="space-y-4 2xl:space-y-8">
              <FadeIn delay={headingDelay}>
                <ProseHeading className="text-white">
                  <TypingText delay={headingDelay} text={section.heading} />
                </ProseHeading>
              </FadeIn>
              {section.paragraphs.map((paragraph) => (
                <FadeIn key={paragraph} delay={nextDelay()}>
                  <p>{paragraph}</p>
                </FadeIn>
              ))}
            </section>
          );
        })}
      </Prose>
      <Process dark className="mb-12 md:mb-24 2xl:mb-36" />
      <FadeIn>
        <ImageGrid images={aboutPage.images} />
      </FadeIn>
    </PageLayout>
  );
}

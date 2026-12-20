import Link from "next/link";
import { PageLayout } from "@/components/layout/page-layout";
import { Prose } from "@/components/layout/prose";
import { FadeIn } from "@/components/animations/fade-in";
import { notFoundPage } from "@/content/pages";

// Text and links: content/pages.ts (`notFoundPage`).
export default function NotFound() {
  return (
    <PageLayout title={notFoundPage.title} textPage>
      <FadeIn>
        <Prose className="space-y-4 2xl:space-y-8">
          <p>{notFoundPage.text}</p>
          <div>
            <p>{notFoundPage.linksIntro}</p>
            <ul>
              {notFoundPage.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </Prose>
      </FadeIn>
    </PageLayout>
  );
}

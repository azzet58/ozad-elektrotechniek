import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/container";
import { PageBreadcrumb } from "@/components/layout/page-breadcrumb";
import { FadeIn } from "@/components/animations/fade-in";

type PageHeaderProps = {
  /** The page title (h1). */
  title: string;
  /** Last step of the breadcrumb trail; the title if left out. */
  breadcrumb?: string;
  /** Steps between "Home" and this page, e.g. Projecten on a project. */
  parents?: { title: string; href: string }[];
  /** Black page with white text (Over ons). */
  dark?: boolean;
  /** Pages that are mainly running text get more room under the title. */
  textPage?: boolean;
};

/** Breadcrumb trail and page title, the same on every subpage. */
export function PageHeader({
  title,
  breadcrumb = title,
  parents,
  dark = false,
  textPage = false,
}: PageHeaderProps) {
  return (
    <>
      <PageBreadcrumb current={breadcrumb} parents={parents} dark={dark} />
      <FadeIn>
        <h1
          className={cn(
            "font-heading mb-12 text-4xl md:text-5xl 2xl:text-7xl",
            textPage ? "md:mb-24 2xl:mb-36" : "2xl:mb-24",
            dark && "text-white",
          )}
        >
          {title}
        </h1>
      </FadeIn>
    </>
  );
}

/**
 * A subpage: the spacing below the menu and above the footer, the content
 * width, the breadcrumb and the title. The page's own content goes inside.
 */
export function PageLayout({
  children,
  ...header
}: PageHeaderProps & { children: React.ReactNode }) {
  return (
    <div
      data-nav-theme={header.dark ? "dark" : "light"}
      className={cn("py-24 lg:py-36", header.dark && "bg-black")}
    >
      <Container>
        <PageHeader {...header} />
        {children}
      </Container>
    </div>
  );
}

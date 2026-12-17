import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FaWhatsapp, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { Container } from "@/components/layout/container";
import { PageBreadcrumb } from "@/components/layout/page-breadcrumb";
import { FadeIn } from "@/components/animations/fade-in";
import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { company } from "@/content/site";

const contactButtons = [
  {
    label: "Stuur ons een WhatsApp-bericht",
    href: company.whatsapp,
    Icon: FaWhatsapp,
    iconClass: "size-4 lg:size-6 2xl:size-7",
  },
  {
    label: "Bel ons",
    href: `tel:${company.phoneLink}`,
    Icon: FaPhoneAlt,
    iconClass: "size-3 lg:size-4 2xl:size-5",
  },
  {
    label: "Stuur ons een e-mail",
    href: `mailto:${company.email}`,
    Icon: FaEnvelope,
    iconClass: "size-3 lg:size-4 2xl:size-5",
  },
];

export const metadata: Metadata = pageMetadata({
  title: "Vacatures",
  description:
    "Özad Elektrotechniek B.V. is op zoek naar elektromonteurs. Sluit je aan bij ons team in Rotterdam.",
  path: "/vacatures",
});

export default function Services() {
  return (
    <div data-nav-theme="light" className="py-24 lg:py-36">
      <Container>
        <PageBreadcrumb current="Vacatures" />
        <FadeIn>
          <h1 className="font-heading mb-12 text-4xl md:text-5xl 2xl:mb-36 2xl:text-7xl">
            Sluit je aan bij de Özad familie
          </h1>
          <div className="grid md:grid-cols-2">
            <div className="space-y-12 rounded-t-md bg-zinc-800 px-12 py-12 md:rounded-t-none md:rounded-l-md md:py-24 lg:py-36 2xl:space-y-24 2xl:py-64">
              <h2 className="text-center text-xl font-semibold text-black text-white md:text-2xl lg:text-3xl 2xl:text-5xl">
                Elektromonteur
              </h2>
              <div className="flex justify-center gap-2 lg:gap-4">
                {contactButtons.map(({ label, href, Icon, iconClass }) => (
                  <Button
                    key={href}
                    asChild
                    className="cursor-pointer self-start rounded-full bg-blue-600 p-5 font-bold hover:bg-blue-700 md:text-sm lg:p-6 2xl:p-7 2xl:text-lg"
                  >
                    <Link href={href} aria-label={label}>
                      {/* The wrapper keeps the button's own padding: shadcn
                          narrows buttons whose direct child is an icon. */}
                      <span className="flex items-center gap-2">
                        <Icon className={iconClass} />
                      </span>
                    </Link>
                  </Button>
                ))}
              </div>
            </div>
            <div className="overflow-hidden rounded-b-md md:rounded-tr-md md:rounded-b-none md:rounded-br-md">
              <div className="relative aspect-[4/4]">
                <Image
                  src="/images/services/elektromonteur.webp"
                  fill
                  alt="Elektromonteur bij Özad Elektrotechniek"
                  className="h-full object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </FadeIn>
      </Container>
    </div>
  );
}

import Link from "next/link";
import { FaLinkedin, FaWhatsapp, FaInstagram } from "react-icons/fa";
import Image from "next/image";
import { Container } from "@/components/layout/container";
import {
  certificates,
  company,
  footerColumns,
  legalLinks,
  socialLinks,
} from "@/content/site";

const socialIcons = {
  linkedin: FaLinkedin,
  whatsapp: FaWhatsapp,
  instagram: FaInstagram,
};

export default function Footer() {
  return (
    <div className="bg-neutral-900 pt-24 2xl:pt-48">
      <Container>
        <div className="justify-between gap-12 space-y-12 text-sm font-medium lg:flex 2xl:text-base">
          <div className="space-y-8 text-neutral-300 lg:space-y-8">
            <ul className="text-white">
              <li>
                <a
                  href={`tel:${company.phoneLink}`}
                  className="transition-colors hover:text-neutral-300"
                >
                  {company.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="transition-colors hover:text-neutral-300"
                >
                  {company.email}
                </a>
              </li>
            </ul>
            <ul>
              <li>
                <b>KvK:</b> {company.kvk}
              </li>
              <li>
                <b>BTW:</b> {company.btw}
              </li>
            </ul>
            <ul className="flex flex-wrap gap-4">
              {socialLinks.map(({ network, label, href }) => {
                const Icon = socialIcons[network];
                return (
                  <li key={href}>
                    <Link href={href} aria-label={label} className="block">
                      <Icon className="size-7 transition-colors hover:text-white 2xl:size-8" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-12 text-sm font-medium text-neutral-300 md:grid-cols-3 2xl:text-base">
            {footerColumns.map((column) => (
              <div key={column.heading}>
                <p className="mb-4 font-bold text-white">{column.heading}</p>
                <ul className="space-y-2">
                  {column.links.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="transition-colors hover:text-white"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-24 items-center justify-between space-y-8 text-white md:mt-24 md:mb-12 md:flex md:space-y-0 2xl:mt-48">
          <div>
            <Link href="/" className="block w-fit">
              <Image
                src="/images/logos/ozad-elektrotechniek-logo-white.webp"
                width={175}
                height={175}
                alt="Özad Elektrotechniek Logo"
                className="w-24 2xl:w-36"
              />
            </Link>
          </div>
          {certificates.length > 0 && (
            <ul className="flex flex-wrap items-center gap-4 grayscale">
              {certificates.map((item) => (
                <li key={item.alt}>
                  <Image
                    src={item.src}
                    width={100}
                    height={100}
                    alt={item.alt}
                    className="w-16 2xl:w-24"
                  />
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-8 items-center justify-between space-y-4 border-t border-neutral-800 py-10 text-xs text-neutral-400 md:flex md:space-y-0 2xl:text-sm">
          <p>
            ©{new Date().getFullYear()} {company.legalName}
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {legalLinks.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </div>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Contact from "./contact-client";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description:
    "Neem contact op met Özad Elektrotechniek B.V. via ons contactformulier of WhatsApp. Gevestigd in Rotterdam.",
  path: "/contact",
});

export default function Page() {
  return <Contact />;
}

import Link from "next/link";
import { PageLayout } from "@/components/layout/page-layout";
import { Prose, ProseSection } from "@/components/layout/prose";
import { FadeIn } from "@/components/animations/fade-in";
import { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { company } from "@/content/site";

export const metadata: Metadata = {
  ...pageMetadata({ title: "Disclaimer", path: "/disclaimer" }),
  robots: {
    index: false,
  },
};

export default function Disclaimer() {
  return (
    <PageLayout title="Disclaimer" textPage>
      <FadeIn>
        <Prose>
          <ProseSection>
            <p>
              Op deze pagina vindt u de disclaimer van{" "}
              <Link href={company.url}>{company.url}</Link>, zoals deze
              beschikbaar is gesteld door Özad Elektrotechniek B.V.. In deze
              disclaimer geven wij aan onder welk voorbehoud wij de informatie
              op onze website aan u aanbieden.
            </p>
          </ProseSection>
          <ProseSection heading="Intellectueel eigendom">
            <p>
              Het gebruik van de informatie op deze website is gratis zolang u
              deze informatie niet kopieert, verspreidt of op een andere manier
              gebruikt of misbruikt. U mag de informatie op deze website alleen
              hergebruiken volgens de regelingen van het dwingend recht.
            </p>
            <p>
              Zonder uitdrukkelijke schriftelijke toestemming van Özad
              Elektrotechniek B.V. is het niet toegestaan tekst, fotomateriaal
              of andere materialen op deze website her te gebruiken. Het
              intellectueel eigendom berust bij Özad Elektrotechniek B.V..
            </p>
          </ProseSection>
          <ProseSection heading="Geen garantie op juistheid">
            <p>
              Voor eventuele prijzen of andere informatie die op onze website
              staan, geldt dat wij streven naar een zo zorgvuldig mogelijke
              weergave van de realiteit en de bedoelde prijzen en informatie.
              Fouten die daarbij ontstaan en herkenbaar zijn als programmeer dan
              wel typefouten, vormen nooit een aanleiding om een contract dan
              wel overeenkomst met Özad Elektrotechniek B.V. te mogen claimen of
              te veronderstellen.
            </p>
            <p>
              Özad Elektrotechniek B.V. streeft naar een zo actueel mogelijke
              website. Mocht ondanks deze inspanningen de informatie van of de
              inhoud op deze website onvolledig en of onjuist zijn, dan kunnen
              wij daarvoor geen aansprakelijkheid aanvaarden.
            </p>
            <p>
              De informatie en/of producten op deze website worden aangeboden
              zonder enige vorm van garantie en/of aanspraak op juistheid. Wij
              behouden ons het recht voor om deze inhoud te wijzigen, te
              verwijderen of opnieuw te plaatsen zonder enige voorafgaande
              mededeling. Özad Elektrotechniek B.V. aanvaardt geen
              aansprakelijkheid voor enige informatie staat waarnaar wij via
              hyperlinks verwijzen.
            </p>
          </ProseSection>
          <ProseSection heading="Wijzigingen">
            <p>
              Mocht deze disclaimer wijzigen, dan vindt u de meest recente
              versie van de disclaimer van{" "}
              <Link href={company.url}>{company.url}</Link> op deze pagina.
            </p>
          </ProseSection>
        </Prose>
      </FadeIn>
    </PageLayout>
  );
}

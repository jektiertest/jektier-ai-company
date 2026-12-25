import { createFileRoute } from "@tanstack/react-router";

import { Card, PageTitle, Section, SectionTitle } from "@/components/site/Layout";
import { PriceTable } from "@/components/site/Pricing";
import { T } from "@/components/site/Text";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { families, nav, pageHead, productStandards, smallStart, ui, whatsappMessages } from "@/content/site";

export const Route = createFileRoute("/services")({
  staticData: { sitemap: true },
  head: () => pageHead("services", "/services"),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      <PageTitle title={nav[2].label} />
      <Section>
        <div className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {families.map((family) => (
            <Card key={family.id} className="flex h-full flex-col">
              <p>
                <span className="inline-block rounded-full border border-ai px-2.5 py-0.5 text-xs font-medium text-ai">
                  {family.english}
                </span>
              </p>
              <h2 className="mt-2 text-2xl font-bold">{family.name}</h2>
              <dl className="mt-5 flex grow flex-col gap-5">
                <div>
                  <dt className="text-sm font-semibold text-highlight">{ui.problemTitle}</dt>
                  <dd className="mt-1 text-muted-foreground">{family.problem}</dd>
                </div>
                <div className="grow">
                  <dt className="text-sm font-semibold text-highlight">{ui.getTitle}</dt>
                  <dd className="mt-1">{family.get}</dd>
                </div>
                <div className="border-t border-border pt-4">
                  <dt className="text-sm font-semibold text-highlight">{ui.priceTitle}</dt>
                  <dd className="mt-1 text-lg font-bold">
                    <T>{family.price}</T>
                  </dd>
                </div>
              </dl>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border">
        <SectionTitle>{productStandards.title}</SectionTitle>
        <p className="mt-2 max-w-2xl text-muted-foreground">{productStandards.intro}</p>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {productStandards.items.map((item) => (
            <Card key={item.id}>
              <h3 className="text-lg font-bold">{item.name}</h3>
              <p className="mt-2 text-muted-foreground">{item.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border">
        <div className="max-w-2xl">
          <SectionTitle>{smallStart.title}</SectionTitle>
          <PriceTable caption={smallStart.title} rows={smallStart.items} />
          <p className="mt-8 text-lg">{smallStart.closing}</p>
          <WhatsAppButton className="mt-4 w-full sm:w-auto" message={whatsappMessages.notFound} />
        </div>
      </Section>
    </>
  );
}

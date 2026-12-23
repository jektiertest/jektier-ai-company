import { createFileRoute } from "@tanstack/react-router";

import { Closing } from "@/components/site/Closing";
import { PageTitle, Section, SectionTitle } from "@/components/site/Layout";
import { Placeholder } from "@/components/site/Placeholder";
import { PackageCards, PriceTable } from "@/components/site/Pricing";
import { T } from "@/components/site/Text";
import { monthlyItems, nav, pageHead, placeholders, pricingPage, rulesList, services } from "@/content/site";

export const Route = createFileRoute("/pricing")({
  staticData: { sitemap: true },
  head: () => pageHead("pricing", "/pricing"),
  component: PricingPage,
});

function PricingPage() {
  return (
    <>
      <PageTitle title={nav[3].label} />
      <Section>
        <PackageCards />
      </Section>

      <Section className="border-t border-border">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h2 className="mb-4 text-xl font-bold text-muted-foreground">{pricingPage.singleTitle}</h2>
            <PriceTable caption={pricingPage.singleTitle} rows={services} />
          </div>
          <div>
            <h2 className="mb-4 text-xl font-bold text-muted-foreground">{pricingPage.monthlyTitle}</h2>
            <PriceTable caption={pricingPage.monthlyTitle} rows={monthlyItems} />
            <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
              {rulesList.map((rule) => (
                <li key={rule} className="flex gap-2">
                  <span aria-hidden="true" className="mt-3 size-1 shrink-0 rounded-full bg-primary" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <Placeholder>{placeholders.currency}</Placeholder>
            </div>
          </div>
        </div>
      </Section>

      <Section className="border-t border-border">
        <div className="max-w-3xl">
          <SectionTitle>{pricingPage.faqTitle}</SectionTitle>
          <dl className="divide-y divide-border rounded-2xl border border-border bg-card">
            {pricingPage.faq.map((item) => (
              <div key={item.q} className="p-5">
                <dt className="text-lg font-bold">{item.q}</dt>
                <dd className="mt-2 text-muted-foreground">
                  <T>{item.a}</T>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Closing />
    </>
  );
}

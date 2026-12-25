import { createFileRoute } from "@tanstack/react-router";

import { Closing } from "@/components/site/Closing";
import { PageTitle, Section, SectionTitle } from "@/components/site/Layout";
import { PriceTable } from "@/components/site/Pricing";
import { T } from "@/components/site/Text";
import { comparison, extras, monthlyItems, nav, pageHead, pricingPage, rulesList, services, warranty } from "@/content/site";

export const Route = createFileRoute("/pricing")({
  staticData: { sitemap: true },
  head: () => pageHead("pricing", "/pricing"),
  component: PricingPage,
});

function PricingPage() {
  return (
    <>
      <PageTitle title={nav[3].label} />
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


      <Section className="border-t border-border">
        <h2 className="mb-4 text-xl font-bold text-muted-foreground">خدمات إضافية</h2>
        <PriceTable caption="خدمات إضافية" rows={extras} />
      </Section>

      <Section className="border-t border-border">
        <h2 className="mb-4 text-xl font-bold text-muted-foreground">{warranty.title}</h2>
        <PriceTable
          caption={warranty.title}
          rows={warranty.rows.map((row) => ({ name: row.name, price: row.duration }))}
        />
        <p className="mt-3 text-sm text-muted-foreground">{warranty.note}</p>
        <p className="mt-2 text-sm font-medium">{warranty.fixes}</p>
      </Section>

      <Section className="border-t border-border">
        <h2 className="mb-4 text-xl font-bold text-muted-foreground">{comparison.title}</h2>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-start text-sm md:text-base">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="px-4 py-3 text-start font-medium">{comparison.cols.service}</th>
                <th scope="col" className="px-4 py-3 text-start font-medium">{comparison.cols.ours}</th>
                <th scope="col" className="px-4 py-3 text-start font-medium text-muted-foreground">{comparison.cols.market}</th>
              </tr>
            </thead>
            <tbody>
              {comparison.rows.map((row) => (
                <tr key={row.name} className="border-b border-border last:border-b-0">
                  <th scope="row" className="px-4 py-3 text-start align-top font-medium">{row.name}</th>
                  <td className="px-4 py-3 text-start align-top">{row.ours}</td>
                  <td className="px-4 py-3 text-start align-top text-muted-foreground">{row.market}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{comparison.note}</p>
      </Section>
      <Closing />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";

import { Card, PageTitle, Section } from "@/components/site/Layout";
import { Placeholder } from "@/components/site/Placeholder";
import { T } from "@/components/site/Text";
import { nav, pageHead, placeholders, processPage, steps } from "@/content/site";

export const Route = createFileRoute("/process")({
  staticData: { sitemap: true },
  head: () => pageHead("process", "/process"),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <>
      <PageTitle title={nav[4].label} />
      <Section>
        <ol className="grid gap-4 md:grid-cols-2 md:gap-6">
          {steps.map((step) => (
            <li key={step.number}>
              <Card className="flex h-full items-start gap-4">
                <span className="num inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-highlight text-xl font-bold text-highlight">
                  {step.number}
                </span>
                <div>
                  <h2 className="text-xl font-bold">
                    <T>{step.title}</T>
                  </h2>
                  <p className="mt-2 text-muted-foreground">
                    <T>{step.line}</T>
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </Section>

      <Section className="border-t border-border">
        <div className="grid gap-4 md:grid-cols-2 md:gap-6">
          <Card>
            <h2 className="text-xl font-bold">{processPage.notHappyTitle}</h2>
            <div className="mt-3">
              <Placeholder>{placeholders.notHappy}</Placeholder>
            </div>
          </Card>
          <Card>
            <h2 className="text-xl font-bold">{processPage.ownershipTitle}</h2>
            <p className="mt-3 text-muted-foreground">{processPage.ownership}</p>
          </Card>
        </div>
      </Section>
    </>
  );
}

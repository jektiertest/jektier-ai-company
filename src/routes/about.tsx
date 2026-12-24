import { createFileRoute } from "@tanstack/react-router";
import { MapPin, X } from "lucide-react";

import { PageTitle, Section, SectionTitle } from "@/components/site/Layout";
import { FounderPhoto } from "@/components/site/Projects";
import { about, home, nav, pageHead, site } from "@/content/site";

export const Route = createFileRoute("/about")({
  staticData: { sitemap: true },
  head: () => pageHead("about", "/about"),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageTitle title={nav[5].label} />
      <Section>
        <div className="grid items-center gap-8 md:grid-cols-[280px_minmax(0,1fr)] md:gap-12">
          <FounderPhoto />
          <div className="max-w-2xl">
            <p className="text-xl leading-loose">{home.founder}</p>
            <p className="mt-6 flex items-start gap-2 text-muted-foreground">
              <MapPin className="mt-1.5 size-5 shrink-0 text-highlight" strokeWidth={1.5} aria-hidden="true" />
              <span>{site.workArea}</span>
            </p>
          </div>
        </div>
      </Section>

      <Section className="border-t border-border">
        <div className="flex justify-center rounded-2xl bg-[#000000] p-6 md:p-10">
          <img
            src={site.logoFull}
            alt={site.brand}
            width={360}
            height={360}
            loading="lazy"
            className="h-auto w-full max-w-[360px]"
          />
        </div>
      </Section>

      <Section className="border-t border-border">
        <div className="max-w-3xl">
          <SectionTitle>{about.notTitle}</SectionTitle>
          <ul className="divide-y divide-border rounded-2xl border border-border bg-card">
            {about.not.map((line) => (
              <li key={line} className="flex items-start gap-3 p-5">
                <X className="mt-1.5 size-5 shrink-0 text-muted-foreground" strokeWidth={1.5} aria-hidden="true" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}

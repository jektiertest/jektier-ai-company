import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Bot, Clock, Eye, KeyRound, MonitorSmartphone, Workflow } from "lucide-react";

import { Closing } from "@/components/site/Closing";
import { Card, Container, Section, SectionTitle } from "@/components/site/Layout";
import { OfferCountdown } from "@/components/site/OfferCountdown";
import { FounderPhoto, ProjectCard } from "@/components/site/Projects";
import { T } from "@/components/site/Text";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { Button } from "@/components/ui/button";
import { brand, families, home, jsonLd, nav, packages, pageHead, projects, steps, ui } from "@/content/site";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    ...pageHead("home", "/"),
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

const familyIcons = { site: MonitorSmartphone, bot: Bot, automation: Workflow } as const;
const whyIcons = { eye: Eye, key: KeyRound, clock: Clock } as const;
const label = (to: (typeof nav)[number]["to"]) => nav.find((item) => item.to === to)?.label ?? "";

function DetailsLink({ to }: { to: "/services" | "/pricing" | "/process" | "/about" | "/work" }) {
  return (
    <Link
      to={to}
      className="inline-flex min-h-11 items-center gap-1.5 text-highlight underline-offset-4 transition-colors duration-200 hover:underline"
    >
      {ui.details}
      <ArrowLeft className="size-4" strokeWidth={1.5} aria-hidden="true" />
    </Link>
  );
}

function Index() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden pt-14 pb-12 md:pt-24 md:pb-20">
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute top-0 left-1/2 h-[420px] w-[min(900px,140vw)] -translate-x-1/2"
        />
        <Container className="relative">
          <p className="mb-4 font-heading text-sm font-semibold tracking-wide text-highlight sm:text-base">
            {brand.englishLine}
          </p>
          <h1 className="max-w-3xl text-[2rem] leading-[1.4] font-extrabold md:text-5xl md:leading-[1.35]">
            <T>{home.headline}</T>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground md:text-xl">{home.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild variant="cta">
              <Link to="/contact">{ui.startCta}</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/" hash="work">
                {ui.workCta}
              </Link>
            </Button>
            <WhatsAppButton variant="outline" />
          </div>
          <OfferCountdown />
          <p className="mt-4 max-w-2xl text-sm text-muted-foreground">
            <T>{ui.reach}</T>
          </p>
          <p className="mt-6 text-sm text-muted-foreground">
            {home.trust.map((item, i) => (
              <span key={item}>
                {i > 0 ? <span aria-hidden="true"> · </span> : null}
                <span className="whitespace-nowrap">
                  <T>{item}</T>
                </span>
              </span>
            ))}
          </p>
          <p className="mt-10 border-t border-border pt-6 font-heading text-lg font-bold text-highlight md:text-xl">
            {brand.arabicLine}
          </p>
        </Container>
      </section>

      {/* Work */}
      <Section id="work" className="border-t border-border">
        <SectionTitle>{label("/work")}</SectionTitle>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>

      {/* Problem */}
      <Section className="border-t border-border">
        <div className="max-w-3xl space-y-4 text-xl leading-loose md:text-2xl md:leading-loose">
          <p>{home.problem[0]}</p>
          <p className="text-muted-foreground">{home.problem[1]}</p>
        </div>
      </Section>

      {/* Services */}
      <Section className="border-t border-border">
        <SectionTitle>{label("/services")}</SectionTitle>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {families.map((family) => {
            const Icon = familyIcons[family.icon];
            return (
              <Card key={family.id} className="flex h-full flex-col">
                <Icon className="size-7 text-highlight" strokeWidth={1.5} aria-hidden="true" />
                <p className="mt-4">
                  <span className="inline-block rounded-full border border-ai px-2.5 py-0.5 text-xs font-medium text-ai">
                    {family.english}
                  </span>
                </p>
                <h3 className="mt-2 text-xl font-bold">{family.name}</h3>
                <p className="mt-2 grow text-muted-foreground">{family.get}</p>
                <p className="mt-4 border-t border-border pt-4 font-bold">
                  <T>{family.price}</T>
                </p>
              </Card>
            );
          })}
        </div>
        <div className="mt-4">
          <DetailsLink to="/services" />
        </div>
      </Section>

      {/* Why */}
      <Section className="border-t border-border">
        <SectionTitle>{ui.whyTitle}</SectionTitle>
        <div className="grid gap-4 md:grid-cols-3 md:gap-6">
          {home.why.map((point) => {
            const Icon = whyIcons[point.icon];
            return (
              <Card key={point.title}>
                <Icon className="size-7 text-highlight" strokeWidth={1.5} aria-hidden="true" />
                <h3 className="mt-4 text-lg font-bold">
                  <T>{point.title}</T>
                </h3>
                <p className="mt-2 text-muted-foreground">{point.text}</p>
              </Card>
            );
          })}
        </div>
      </Section>

      {/* Process */}
      <Section className="border-t border-border">
        <SectionTitle>{label("/process")}</SectionTitle>
        <ol className="grid gap-4 md:grid-cols-4 md:gap-6">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5 md:flex-col md:gap-3"
            >
              <span className="num inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-highlight text-lg font-bold text-highlight">
                {step.number}
              </span>
              <span className="pt-1.5 font-semibold md:pt-0">
                <T>{step.title}</T>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-4">
          <DetailsLink to="/process" />
        </div>
      </Section>

      {/* Prices */}
      <Section className="border-t border-border">
        <SectionTitle>{label("/pricing")}</SectionTitle>
        <ul className="overflow-hidden rounded-2xl border border-border bg-card">
          {packages.map((pkg) => (
            <li
              key={pkg.id}
              className="flex flex-col gap-1 border-b border-border px-5 py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <span className={pkg.isDefault ? "text-xl font-bold" : "text-lg font-bold"}>
                {pkg.name}
              </span>
              <span className={pkg.isDefault ? "text-lg font-bold" : "text-muted-foreground"}>
                <T>{pkg.price}</T>
              </span>
            </li>
          ))}
        </ul>
        <div className="mt-4">
          <DetailsLink to="/pricing" />
        </div>
      </Section>

      {/* Founder */}
      <Section className="border-t border-border">
        <SectionTitle>{label("/about")}</SectionTitle>
        <div className="grid items-center gap-8 md:grid-cols-[280px_minmax(0,1fr)] md:gap-12">
          <FounderPhoto />
          <p className="max-w-2xl text-xl leading-loose">{home.founder}</p>
        </div>
      </Section>

      <Closing />
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";

import { Container, PageTitle } from "@/components/site/Layout";
import { PhoneFrame, ProjectLink } from "@/components/site/Projects";
import { T } from "@/components/site/Text";
import { nav, pageHead, projects, workPage } from "@/content/site";

export const Route = createFileRoute("/work")({
  staticData: { sitemap: true },
  head: () => pageHead("work", "/work"),
  component: WorkPage,
});

function WorkPage() {
  return (
    <>
      <PageTitle title={nav[1].label} />
      {projects.map((project) => (
        <section key={project.id} className="border-b border-border py-12 md:py-16">
          <Container>
            <div className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_220px] md:gap-12">
              <div>
                <h2 className="text-2xl font-bold md:text-3xl">{project.name}</h2>
                <p className="mt-3 mb-4 max-w-xl text-lg text-muted-foreground">
                  <T>{project.line}</T>
                </p>
                <ProjectLink project={project} />
              </div>
              <PhoneFrame />
            </div>
          </Container>
        </section>
      ))}
      <Container className="py-12 md:py-16">
        <p className="text-xl font-semibold md:text-2xl">{workPage.closing}</p>
      </Container>
    </>
  );
}

import { createFileRoute } from "@tanstack/react-router";

import { Container, PageTitle, Section } from "@/components/site/Layout";
import { ProjectCard } from "@/components/site/Projects";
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
      <Section>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-6 min-[900px]:grid-cols-3 min-[1280px]:grid-cols-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Section>
      <Container className="pb-12 md:pb-16">
        <p className="text-xl font-semibold md:text-2xl">{workPage.closing}</p>
      </Container>
    </>
  );
}

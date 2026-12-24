import { ExternalLink } from "lucide-react";

import { placeholders, projects, ui } from "@/content/site";

import { Card } from "./Layout";
import { Placeholder } from "./Placeholder";
import { T } from "./Text";

type Project = (typeof projects)[number];

export function ProjectLink({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center gap-2 text-highlight underline-offset-4 transition-colors duration-200 hover:underline"
    >
      <ExternalLink className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      <span>{ui.openSite}</span>
      <span dir="ltr" className="text-sm break-all text-muted-foreground">
        {project.host}
      </span>
    </a>
  );
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex h-full flex-col">
      <h3 className="text-xl font-bold">{project.name}</h3>
      <p className="mt-2 mb-4 grow text-muted-foreground">
        <T>{project.line}</T>
      </p>
      <ProjectLink project={project} />
    </Card>
  );
}

/** An empty phone frame, waiting for the owner's screenshot. */
export function PhoneFrame() {
  return (
    <div className="flex aspect-[9/19] w-[220px] max-w-full items-center justify-center rounded-[28px] border border-border bg-card p-4">
      <Placeholder>{placeholders.screenshots}</Placeholder>
    </div>
  );
}

/** An empty frame for the founder's photo. */
export function FounderPhoto() {
  return (
    <div className="flex aspect-square w-full max-w-[280px] items-center justify-center rounded-2xl border border-border bg-card p-4">
      <Placeholder>{placeholders.founderPhoto}</Placeholder>
    </div>
  );
}

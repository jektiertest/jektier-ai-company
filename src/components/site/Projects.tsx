import { ExternalLink } from "lucide-react";

import { projects, ui } from "@/content/site";

import { Card } from "./Layout";
import { T } from "./Text";

type Project = (typeof projects)[number];

export function ProjectLink({ project }: { project: Project }) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 w-full flex-wrap items-center gap-x-2 gap-y-1 text-highlight underline-offset-4 transition-colors duration-200 hover:underline"
    >
      <ExternalLink className="size-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
      <span className="whitespace-nowrap">{ui.openSite}</span>
      <span dir="ltr" className="w-full min-w-0 text-[12px] break-all text-muted-foreground">
        {project.host}
      </span>
    </a>
  );
}

/** One project card: image, name, a single line, and the link that opens it. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden p-0">
      <img
        src={project.image}
        alt={project.name}
        width={640}
        height={400}
        loading="lazy"
        decoding="async"
        className="aspect-[16/10] w-full object-cover"
      />
      <div className="flex grow flex-col p-5 md:p-6">
        <h3 className="text-xl font-bold">{project.name}</h3>
        <p className="mt-2 mb-4 grow text-muted-foreground">
          <T>{project.line}</T>
        </p>
        <ProjectLink project={project} />
      </div>
    </Card>
  );
}

/** The founder's photo frame is hidden until the owner sends the real photo.
 *  No stock photo and no invented image goes here. */
export function FounderPhoto() {
  return null;
}

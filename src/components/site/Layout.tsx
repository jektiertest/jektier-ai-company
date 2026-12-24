import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-4 sm:px-6 md:px-20 min-[1360px]:px-6", className)}>{children}</div>;
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("py-12 md:py-20", className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn("mb-6 text-2xl font-bold md:mb-8 md:text-3xl", className)}>{children}</h2>;
}

export function PageTitle({ title, lead }: { title: string; lead?: ReactNode }) {
  return (
    <header className="border-b border-border pt-10 pb-8 md:pt-16 md:pb-12">
      <Container>
        <h1 className="text-3xl font-bold md:text-4xl">{title}</h1>
        {lead ? <p className="mt-3 max-w-2xl text-muted-foreground">{lead}</p> : null}
      </Container>
    </header>
  );
}

export function Card({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-2xl border border-border bg-card p-5 md:p-6", className)}>{children}</div>
  );
}

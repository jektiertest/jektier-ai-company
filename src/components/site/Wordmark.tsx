import { Link } from "@tanstack/react-router";

import { site } from "@/content/site";
import { cn } from "@/lib/utils";

export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      dir="ltr"
      aria-label={site.brandAr}
      className={cn(
        "inline-flex min-h-11 items-baseline gap-1 font-heading text-xl font-bold tracking-[0.18em]",
        className,
      )}
    >
      {site.brand}
      <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
    </Link>
  );
}

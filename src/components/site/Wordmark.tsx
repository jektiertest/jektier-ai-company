import { Link } from "@tanstack/react-router";

import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/** The owner's gear emblem beside the name as plain text. Never a drawn substitute. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      dir="ltr"
      aria-label={site.brandAr}
      className={cn("inline-flex min-h-11 items-center gap-2.5", className)}
    >
      <img src={site.logoGear} alt="جيكتير" width={40} height={40} className="size-10 shrink-0" />
      <span className="font-brand text-xl font-bold tracking-[0.08em]">{site.brand}</span>
    </Link>
  );
}

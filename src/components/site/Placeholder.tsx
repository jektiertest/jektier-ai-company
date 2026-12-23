import { cn } from "@/lib/utils";

/** A gap the owner must fill. Shown as written, small and muted. */
export function Placeholder({ children, className }: { children: string; className?: string }) {
  return (
    <span
      dir="ltr"
      className={cn(
        "inline-block max-w-full rounded-md border border-dashed border-foreground/30 px-2 py-1 text-center text-[12px] leading-snug break-words text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

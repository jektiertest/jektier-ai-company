import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { packages, ui } from "@/content/site";
import { cn } from "@/lib/utils";

import { T } from "./Text";

/** The three packages. The default one is visually stronger, with no badge. */
export function PackageCards() {
  return (
    <div className="grid items-stretch gap-4 lg:grid-cols-3 lg:gap-6">
      {packages.map((pkg) => (
        <article
          key={pkg.id}
          className={cn(
            "flex flex-col rounded-2xl border bg-card p-5 md:p-6",
            pkg.isDefault ? "border-2 border-primary lg:-my-3 lg:py-9" : "border-border",
          )}
        >
          <h3 className={cn("text-xl font-bold", pkg.isDefault && "text-2xl")}>{pkg.name}</h3>
          <p className={cn("mt-3 font-bold", pkg.isDefault ? "text-2xl" : "text-xl")}>
            <T>{pkg.price}</T>
          </p>
          <p className="mt-4 grow text-muted-foreground">
            <T>{pkg.includes}</T>
          </p>
          {pkg.forWhom ? (
            <p className="mt-4 border-t border-border pt-4 text-sm">
              <T>{pkg.forWhom}</T>
            </p>
          ) : null}
          <Button asChild variant={pkg.isDefault ? "cta" : "outline"} className="mt-6 w-full">
            <Link to="/contact">{pkg.isDefault ? ui.startCta : ui.contactCta}</Link>
          </Button>
        </article>
      ))}
    </div>
  );
}

/** A quiet name-and-price table. */
export function PriceTable({
  caption,
  rows,
}: {
  caption: string;
  rows: ReadonlyArray<{ name: string; price: string }>;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border">
      <table className="w-full text-start text-sm md:text-base">
        <caption className="sr-only">{caption}</caption>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} className="border-b border-border last:border-b-0">
              <th scope="row" className="px-4 py-3 text-start align-top font-medium">
                {row.name}
              </th>
              <td className="px-4 py-3 text-end align-top text-muted-foreground">
                <T>{row.price}</T>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

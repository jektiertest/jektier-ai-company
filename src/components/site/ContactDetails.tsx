import { Mail, MapPin, MessageCircle } from "lucide-react";

import { placeholders, site, ui } from "@/content/site";

import { Placeholder } from "./Placeholder";

/** WhatsApp number and email. Until the owner fills them, the placeholders show as written. */
export function ContactDetails({ showLocation = false }: { showLocation?: boolean }) {
  return (
    <ul className="space-y-3 text-sm">
      <li className="flex flex-wrap items-center gap-2">
        <MessageCircle className="size-4 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-muted-foreground">{ui.whatsappLabel}:</span>
        {site.whatsappNumber ? (
          <a className="num underline-offset-4 hover:underline" href={`https://wa.me/${site.whatsappNumber}`}>
            +{site.whatsappNumber}
          </a>
        ) : (
          <Placeholder>{placeholders.whatsapp}</Placeholder>
        )}
      </li>
      <li className="flex flex-wrap items-center gap-2">
        <Mail className="size-4 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-muted-foreground">{ui.emailLabel}:</span>
        {site.email ? (
          <a className="underline-offset-4 hover:underline" dir="ltr" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        ) : (
          <Placeholder>{placeholders.email}</Placeholder>
        )}
      </li>
      {showLocation ? (
        <li className="flex items-center gap-2">
          <MapPin className="size-4 shrink-0 text-primary" strokeWidth={1.5} aria-hidden="true" />
          <span>{site.location}</span>
        </li>
      ) : null}
    </ul>
  );
}

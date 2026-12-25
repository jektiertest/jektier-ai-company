import { Linkedin, Mail, MapPin, MessageCircle } from "lucide-react";

import { placeholders, site, social, ui, whatsappLink } from "@/content/site";

import { Placeholder } from "./Placeholder";

/** WhatsApp number and email. Until the owner fills them, the placeholders show as written. */
export function ContactDetails({ showLocation = false }: { showLocation?: boolean }) {
  return (
    <ul className="space-y-3 text-sm">
      <li className="flex flex-wrap items-center gap-2">
        <MessageCircle className="size-4 shrink-0 text-highlight" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-muted-foreground">{ui.whatsappLabel}:</span>
        <a
          className="num inline-flex min-h-11 items-center underline-offset-4 hover:underline"
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
        >
          +{site.whatsappNumber}
        </a>
      </li>
      <li className="flex flex-wrap items-center gap-2">
        <svg viewBox="0 0 24 24" className="size-4 shrink-0 text-highlight" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.3 2 2 6.1 2 11.6c0 2.9 1.2 5.4 3.2 7.1V22l3-1.7c.9.2 1.8.3 2.8.3 5.7 0 10-4.1 10-9.6S17.7 2 12 2zm1 12.9-2.6-2.7-4.9 2.7L11 9.6l2.6 2.7 4.8-2.7-5.4 5.3z" />
        </svg>
        <span className="text-muted-foreground">{ui.messengerLabel}:</span>
        <a
          className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
          href={social.messenger}
          target="_blank"
          rel="noopener noreferrer"
        >
          {ui.messengerLabel}
        </a>
      </li>
      <li className="flex flex-wrap items-center gap-2">
        <Mail className="size-4 shrink-0 text-highlight" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-muted-foreground">{ui.emailLabel}:</span>
        {site.email ? (
          <a
            className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
            dir="ltr"
            href={`mailto:${site.email}`}
          >
            {site.email}
          </a>
        ) : (
          <Placeholder>{placeholders.email}</Placeholder>
        )}
      </li>
      <li className="flex flex-wrap items-center gap-2">
        <Linkedin className="size-4 shrink-0 text-highlight" strokeWidth={1.5} aria-hidden="true" />
        <a
          className="inline-flex min-h-11 items-center underline-offset-4 hover:underline"
          href={social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
        >
          {ui.linkedinLabel}
        </a>
      </li>
      {showLocation ? (
        <li className="flex items-center gap-2">
          <MapPin className="size-4 shrink-0 text-highlight" strokeWidth={1.5} aria-hidden="true" />
          <span>{site.location}</span>
        </li>
      ) : null}
    </ul>
  );
}

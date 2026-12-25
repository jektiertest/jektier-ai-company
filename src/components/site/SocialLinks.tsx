import { Facebook, Instagram, Linkedin, MessageCircle } from "lucide-react";

import { social, ui, whatsappLink } from "@/content/site";

const iconClass =
  "inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:text-foreground";

/** Instagram, Facebook (once published) and a direct WhatsApp chat. Icons only, kept small. */
export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex items-center gap-2 ${className}`}>
      <li>
        <a
          className={iconClass}
          href={social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ui.instagramLabel}
          title={ui.instagramLabel}
        >
          <Instagram className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </a>
      </li>
      {social.facebook ? (
        <li>
          <a
            className={iconClass}
            href={social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ui.facebookLabel}
            title={ui.facebookLabel}
          >
            <Facebook className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </li>
      ) : null}
      {social.linkedin ? (
        <li>
          <a
            className={iconClass}
            href={social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ui.linkedinLabel}
            title={ui.linkedinLabel}
          >
            <Linkedin className="size-4" strokeWidth={1.5} aria-hidden="true" />
          </a>
        </li>
      ) : null}
      <li>
        <a
          className={iconClass}
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ui.whatsappLabel}
          title={ui.whatsappLabel}
        >
          <MessageCircle className="size-4" strokeWidth={1.5} aria-hidden="true" />
        </a>
      </li>
    </ul>
  );
}

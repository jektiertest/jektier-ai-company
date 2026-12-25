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
          href={social.messenger}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ui.messengerLabel}
          title={ui.messengerLabel}
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.3 2 2 6.1 2 11.6c0 2.9 1.2 5.4 3.2 7.1V22l3-1.7c.9.2 1.8.3 2.8.3 5.7 0 10-4.1 10-9.6S17.7 2 12 2zm1 12.9-2.6-2.7-4.9 2.7L11 9.6l2.6 2.7 4.8-2.7-5.4 5.3z" />
          </svg>
        </a>
      </li>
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

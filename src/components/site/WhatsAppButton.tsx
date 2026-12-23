import { MessageCircle } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ui, whatsappLink } from "@/content/site";

interface Props {
  variant?: "default" | "outline";
  message?: string;
  label?: string;
  className?: string;
}

export function WhatsAppButton({ variant = "default", message, label = ui.whatsappCta, className }: Props) {
  return (
    <Button asChild variant={variant} className={className}>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
        <MessageCircle strokeWidth={1.5} aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}

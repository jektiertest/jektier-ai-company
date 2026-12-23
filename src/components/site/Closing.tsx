import { copy } from "@/content/site";

import { ContactDetails } from "./ContactDetails";
import { ContactForm } from "./ContactForm";
import { Section } from "./Layout";
import { T } from "./Text";
import { WhatsAppButton } from "./WhatsAppButton";

/** Closing block: the offer line, the form, a direct WhatsApp button and the email. */
export function Closing() {
  return (
    <Section className="border-t border-border">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div>
          <h2 className="text-2xl leading-relaxed font-bold md:text-3xl md:leading-relaxed">
            <T>{copy.closing}</T>
          </h2>
          <WhatsAppButton className="mt-6 w-full sm:w-auto" />
          <div className="mt-6">
            <ContactDetails />
          </div>
        </div>
        <ContactForm />
      </div>
    </Section>
  );
}

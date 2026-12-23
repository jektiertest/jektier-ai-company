import { createFileRoute } from "@tanstack/react-router";

import { ContactDetails } from "@/components/site/ContactDetails";
import { ContactForm } from "@/components/site/ContactForm";
import { PageTitle, Section } from "@/components/site/Layout";
import { T } from "@/components/site/Text";
import { WhatsAppButton } from "@/components/site/WhatsAppButton";
import { copy, nav, pageHead } from "@/content/site";

export const Route = createFileRoute("/contact")({
  staticData: { sitemap: true },
  head: () => pageHead("contact", "/contact"),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageTitle title={nav[6].label} lead={<T>{copy.replyLine}</T>} />
      <Section>
        <div className="grid gap-8 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-12">
          <ContactForm />
          <div>
            <WhatsAppButton className="w-full sm:w-auto" />
            <div className="mt-6">
              <ContactDetails showLocation />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}

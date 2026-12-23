import { createFileRoute } from "@tanstack/react-router";

import { PageTitle, Section } from "@/components/site/Layout";
import { pageHead, privacy } from "@/content/site";

export const Route = createFileRoute("/privacy")({
  staticData: { sitemap: true },
  head: () => pageHead("privacy", "/privacy"),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <>
      <PageTitle title={privacy.title} />
      <Section>
        <div className="max-w-2xl space-y-5 text-lg">
          {privacy.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </Section>
    </>
  );
}

import { Link } from "@tanstack/react-router";

import { nav, placeholders, site, ui } from "@/content/site";

import { ContactDetails } from "./ContactDetails";
import { Container } from "./Layout";
import { Placeholder } from "./Placeholder";
import { T } from "./Text";
import { Wordmark } from "./Wordmark";

export function SiteFooter() {
  return (
    <footer className="border-t border-border pt-10 pb-28 md:pb-10">
      <Container>
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <Wordmark />
            <p className="mt-2 text-muted-foreground">
              <T>{site.footerLine}</T>
            </p>
          </div>
          <nav aria-label="روابط الموقع">
            <ul className="grid grid-cols-2 gap-x-4">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <ContactDetails />
            <div className="mt-3">
              <Placeholder>{placeholders.domain}</Placeholder>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-4 text-sm text-muted-foreground">
          <p>
            <T>{site.copyright}</T>
          </p>
          <Link to="/privacy" className="inline-flex min-h-11 items-center underline-offset-4 hover:underline">
            {ui.privacy}
          </Link>
        </div>
      </Container>
    </footer>
  );
}

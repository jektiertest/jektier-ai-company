import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { nav, ui } from "@/content/site";

import { Container } from "./Layout";
import { SocialLinks } from "./SocialLinks";
import { WhatsAppButton } from "./WhatsAppButton";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = useLocation({ select: (l) => l.pathname });

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
        <Container className="flex h-16 items-center justify-between gap-4 md:px-6">
          <Wordmark />
          <nav aria-label="الرئيسية" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: true }}
                className="inline-flex min-h-11 items-center rounded-full px-3 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground data-[status=active]:bg-primary/25 data-[status=active]:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <SocialLinks className="hidden sm:flex" />
            <WhatsAppButton variant="outline" className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={ui.menuOpen}
              aria-expanded={open}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border lg:hidden"
            >
              <Menu className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {open ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={ui.menuOpen}
          className="fade-up fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background lg:hidden"
        >
          <Container className="flex h-16 shrink-0 items-center justify-between border-b border-border md:px-6">
            <Wordmark />
            <button
              type="button"
              autoFocus
              onClick={() => setOpen(false)}
              aria-label={ui.menuClose}
              className="inline-flex size-11 items-center justify-center rounded-full border border-border"
            >
              <X className="size-5" strokeWidth={1.5} aria-hidden="true" />
            </button>
          </Container>
          <Container className="flex grow flex-col py-6">
            <nav aria-label="القائمة" className="flex flex-col">
              {nav.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  activeOptions={{ exact: true }}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center border-b border-border font-heading text-2xl font-bold transition-colors duration-200 data-[status=active]:text-highlight"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <WhatsAppButton className="mt-8 w-full" />
            <SocialLinks className="mt-4 justify-center" />
          </Container>
        </div>
      ) : null}
    </>
  );
}

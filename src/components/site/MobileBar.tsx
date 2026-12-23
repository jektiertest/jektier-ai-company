import { Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { ui } from "@/content/site";

import { WhatsAppButton } from "./WhatsAppButton";

/** Sticky bar at the bottom, mobile only. */
export function MobileBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 px-3 py-2 backdrop-blur-md md:hidden">
      <div className="grid grid-cols-2 gap-2">
        <WhatsAppButton className="px-2 text-sm" />
        <Button asChild variant="outline" className="px-2 text-sm">
          <Link to="/pricing">{ui.pricesCta}</Link>
        </Button>
      </div>
    </div>
  );
}

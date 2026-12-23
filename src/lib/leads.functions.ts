import { createServerFn } from "@tanstack/react-start";

import { leadSchema } from "./lead-schema";

export type SubmitLeadResult = { ok: true } | { ok: false };

export const submitLead = createServerFn({ method: "POST" })
  .inputValidator((data) => leadSchema.parse(data))
  .handler(async ({ data }): Promise<SubmitLeadResult> => {
    // A filled honeypot is a bot: accept quietly and store nothing.
    if (data.website) return { ok: true };

    try {
      const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
      const { error } = await supabaseAdmin.from("leads").insert({
        name: data.name,
        whatsapp: data.whatsapp,
        business: data.business,
        note: data.note ? data.note : null,
        source_page: data.page,
      });
      if (error) {
        console.error("Saving a lead failed:", error.message);
        return { ok: false };
      }
      return { ok: true };
    } catch (error) {
      console.error("Saving a lead failed:", error);
      return { ok: false };
    }
  });

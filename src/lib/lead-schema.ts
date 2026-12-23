import { z } from "zod";

export const WHATSAPP_PATTERN = /^\+?[0-9]{7,15}$/;

export const leadSchema = z.object({
  name: z.string().trim().min(1).max(100),
  whatsapp: z.string().trim().regex(WHATSAPP_PATTERN),
  business: z.string().trim().min(1).max(150),
  note: z.string().trim().max(1000).optional(),
  page: z.string().trim().min(1).max(200),
  // Honeypot: real visitors never see or fill this field.
  website: z.string().max(200).optional(),
});

export type LeadInput = z.infer<typeof leadSchema>;

/** Keeps digits and a leading + only. */
export function cleanWhatsapp(value: string): string {
  const cleaned = value.replace(/[^0-9+]/g, "");
  return cleaned.startsWith("+") ? `+${cleaned.slice(1).replace(/\+/g, "")}` : cleaned.replace(/\+/g, "");
}

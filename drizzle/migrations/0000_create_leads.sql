CREATE TABLE public.leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  name text NOT NULL,
  whatsapp text NOT NULL,
  business text NOT NULL,
  note text,
  source_page text NOT NULL DEFAULT '/'
);
CREATE INDEX leads_created_at_idx ON public.leads (created_at DESC);
GRANT ALL ON public.leads TO service_role;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
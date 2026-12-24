ALTER TABLE public.leads
  ADD COLUMN status text NOT NULL DEFAULT 'new',
  ADD COLUMN replied_at timestamptz;
CREATE INDEX leads_status_idx ON public.leads (status);
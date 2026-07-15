CREATE TABLE IF NOT EXISTS leads (
  id            SERIAL PRIMARY KEY,
  business_name TEXT        NOT NULL,
  address       TEXT        NOT NULL,
  phone         TEXT        NOT NULL,
  email         TEXT        NOT NULL,
  industry      TEXT        NOT NULL,
  lead_quantity TEXT        NOT NULL,
  status        TEXT        NOT NULL DEFAULT 'new',
  notes         TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS leads_created_at_idx ON leads (created_at DESC);
CREATE INDEX IF NOT EXISTS leads_status_idx     ON leads (status);

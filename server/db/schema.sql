-- ============================================================
-- Marketing Data Warehouse — Schema
-- ============================================================

CREATE TABLE IF NOT EXISTS dim_products (
  id         SERIAL PRIMARY KEY,
  product_id INT UNIQUE NOT NULL,
  title      TEXT,
  category   TEXT,
  brand      TEXT,
  thumbnail  TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS fact_product_metrics (
  id           SERIAL PRIMARY KEY,
  product_id   INT REFERENCES dim_products(product_id),
  price        NUMERIC(12,2),
  rating       NUMERIC(3,2),
  stock        INT,
  discount_pct NUMERIC(5,2),
  revenue_est  NUMERIC(14,2),
  recorded_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS fact_social_metrics (
  id              SERIAL PRIMARY KEY,
  platform        TEXT,
  post_id         TEXT,
  likes           INT,
  comments        INT,
  shares          INT,
  reach           INT,
  engagement_rate NUMERIC(6,2),
  recorded_at     TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS fact_traffic (
  id           SERIAL PRIMARY KEY,
  source       TEXT,
  sessions     INT,
  page_views   INT,
  bounce_rate  NUMERIC(5,2),
  avg_duration INT,
  recorded_at  TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS fact_competitor_ads (
  id          SERIAL PRIMARY KEY,
  competitor  TEXT,
  platform    TEXT,
  ad_type     TEXT,
  est_spend   NUMERIC(12,2),
  impressions INT,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS fact_customer_behavior (
  id         SERIAL PRIMARY KEY,
  user_id    INT,
  action     TEXT,
  product_id INT,
  session_id TEXT,
  recorded_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pipeline_logs (
  id         SERIAL PRIMARY KEY,
  status     TEXT,
  message    TEXT,
  duration_ms INT,
  ran_at     TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_fact_product_recorded ON fact_product_metrics(recorded_at DESC);
CREATE INDEX IF NOT EXISTS idx_fact_product_pid ON fact_product_metrics(product_id);
CREATE INDEX IF NOT EXISTS idx_social_platform ON fact_social_metrics(platform);
CREATE INDEX IF NOT EXISTS idx_social_recorded ON fact_social_metrics(recorded_at DESC);
CREATE INDEX IF NOT EXISTS idx_traffic_recorded ON fact_traffic(recorded_at DESC);
CREATE INDEX IF NOT EXISTS idx_behavior_recorded ON fact_customer_behavior(recorded_at DESC);
CREATE INDEX IF NOT EXISTS idx_dim_category ON dim_products(category);

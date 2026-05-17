const { pool } = require('../db')

// ── Products ────────────────────────────────────────────────
const loadProducts = async (data) => {
  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    for (const p of data) {
      await client.query(
        `INSERT INTO dim_products (product_id, title, category, brand, thumbnail)
         VALUES ($1,$2,$3,$4,$5)
         ON CONFLICT (product_id) DO UPDATE
         SET title=$2, category=$3, brand=$4, thumbnail=$5`,
        [p.product_id, p.title, p.category, p.brand, p.thumbnail]
      )
      await client.query(
        `INSERT INTO fact_product_metrics
         (product_id, price, rating, stock, discount_pct, revenue_est)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [p.product_id, p.price, p.rating, p.stock, p.discount_pct, p.revenue_est]
      )
    }
    await client.query('COMMIT')
    console.log(`  → Products: ${data.length} rows`)
  } catch (e) {
    await client.query('ROLLBACK')
    throw e
  } finally {
    client.release()
  }
}

// ── Social ──────────────────────────────────────────────────
const loadSocial = async (data) => {
  for (const r of data) {
    await pool.query(
      `INSERT INTO fact_social_metrics
       (platform, post_id, likes, comments, shares, reach, engagement_rate)
       VALUES ($1,$2,$3,$4,$5,$6,$7)`,
      [r.platform, r.post_id, r.likes, r.comments, r.shares, r.reach, r.engagement_rate]
    )
  }
  console.log(`  → Social: ${data.length} rows`)
}

// ── Traffic ─────────────────────────────────────────────────
const loadTraffic = async (data) => {
  for (const r of data) {
    await pool.query(
      `INSERT INTO fact_traffic (source, sessions, page_views, bounce_rate, avg_duration)
       VALUES ($1,$2,$3,$4,$5)`,
      [r.source, r.sessions, r.page_views, r.bounce_rate, r.avg_duration]
    )
  }
  console.log(`  → Traffic: ${data.length} rows`)
}

// ── Ads ─────────────────────────────────────────────────────
const loadAds = async (data) => {
  for (const r of data) {
    await pool.query(
      `INSERT INTO fact_competitor_ads
       (competitor, platform, ad_type, est_spend, impressions)
       VALUES ($1,$2,$3,$4,$5)`,
      [r.competitor, r.platform, r.ad_type, r.est_spend, r.impressions]
    )
  }
  console.log(`  → Ads: ${data.length} rows`)
}

// ── Behavior ─────────────────────────────────────────────────
const loadBehavior = async (data) => {
  for (const r of data) {
    await pool.query(
      `INSERT INTO fact_customer_behavior
       (user_id, action, product_id, session_id)
       VALUES ($1,$2,$3,$4)`,
      [r.user_id, r.action, r.product_id, r.session_id]
    )
  }
  console.log(`  → Behavior: ${data.length} rows`)
}

module.exports = { loadProducts, loadSocial, loadTraffic, loadAds, loadBehavior }

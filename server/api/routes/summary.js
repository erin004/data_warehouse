const router = require('express').Router()
const { pool } = require('../../db')

// GET /api/summary — all KPIs in one request for dashboard
router.get('/', async (req, res) => {
  try {
    const [products, social, traffic, ads, behavior, logs] = await Promise.all([
      pool.query(`
        SELECT
          ROUND(SUM(m.revenue_est)::numeric, 2)  AS total_revenue,
          ROUND(AVG(m.rating)::numeric, 2)        AS avg_rating,
          COUNT(DISTINCT d.category)              AS categories,
          COUNT(DISTINCT d.product_id)            AS total_products,
          SUM(m.stock)                            AS total_stock
        FROM fact_product_metrics m
        JOIN dim_products d ON d.product_id = m.product_id
        WHERE m.recorded_at = (SELECT MAX(recorded_at) FROM fact_product_metrics)
      `),
      pool.query(`
        SELECT
          ROUND(AVG(engagement_rate)::numeric, 2) AS avg_engagement,
          SUM(likes)                               AS total_likes,
          SUM(reach)                               AS total_reach,
          COUNT(DISTINCT platform)                 AS platforms
        FROM fact_social_metrics
        WHERE recorded_at >= NOW() - INTERVAL '24 hours'
      `),
      pool.query(`
        SELECT
          SUM(sessions)    AS total_sessions,
          SUM(page_views)  AS total_pageviews,
          ROUND(AVG(bounce_rate)::numeric, 2) AS avg_bounce_rate
        FROM fact_traffic
        WHERE recorded_at >= NOW() - INTERVAL '24 hours'
      `),
      pool.query(`
        SELECT
          SUM(est_spend)   AS total_competitor_spend,
          SUM(impressions) AS total_impressions
        FROM fact_competitor_ads
        WHERE recorded_at >= NOW() - INTERVAL '24 hours'
      `),
      pool.query(`
        SELECT action, COUNT(*) AS count
        FROM fact_customer_behavior
        WHERE recorded_at >= NOW() - INTERVAL '24 hours'
        GROUP BY action
        ORDER BY CASE action WHEN 'view' THEN 1 WHEN 'cart' THEN 2 WHEN 'purchase' THEN 3 END
      `),
      pool.query(`
        SELECT status, message, duration_ms, ran_at
        FROM pipeline_logs
        ORDER BY ran_at DESC
        LIMIT 5
      `),
    ])

    res.json({
      products: products.rows[0],
      social:   social.rows[0],
      traffic:  traffic.rows[0],
      ads:      ads.rows[0],
      behavior: behavior.rows,
      pipeline_logs: logs.rows,
    })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

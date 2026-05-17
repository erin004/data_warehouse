const router = require('express').Router()
const { pool } = require('../../db')

// GET /api/ads — competitor spend summary
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT
        competitor,
        SUM(est_spend)   AS total_spend,
        SUM(impressions) AS total_impressions,
        COUNT(*)         AS ad_count,
        ROUND((SUM(est_spend) / NULLIF(SUM(impressions), 0) * 1000)::numeric, 2) AS cpm
      FROM fact_competitor_ads
      WHERE recorded_at >= NOW() - INTERVAL '24 hours'
      GROUP BY competitor
      ORDER BY total_spend DESC
    `)
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET /api/ads/by-platform
router.get('/by-platform', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT
        platform,
        SUM(est_spend)   AS total_spend,
        SUM(impressions) AS total_impressions
      FROM fact_competitor_ads
      WHERE recorded_at >= NOW() - INTERVAL '24 hours'
      GROUP BY platform
      ORDER BY total_spend DESC
    `)
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

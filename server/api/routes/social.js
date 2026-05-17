const router = require('express').Router()
const { pool } = require('../../db')

// GET /api/social — latest metrics grouped by platform
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT
        platform,
        COUNT(*)                                     AS post_count,
        SUM(likes)                                   AS total_likes,
        SUM(comments)                                AS total_comments,
        SUM(shares)                                  AS total_shares,
        SUM(reach)                                   AS total_reach,
        ROUND(AVG(engagement_rate)::numeric, 2)      AS avg_engagement_rate,
        ROUND(MAX(engagement_rate)::numeric, 2)      AS peak_engagement_rate
      FROM fact_social_metrics
      WHERE recorded_at >= NOW() - INTERVAL '24 hours'
      GROUP BY platform
      ORDER BY avg_engagement_rate DESC
    `)
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET /api/social/raw — individual posts
router.get('/raw', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT platform, post_id, likes, comments, shares, reach, engagement_rate, recorded_at
      FROM fact_social_metrics
      ORDER BY recorded_at DESC
      LIMIT 100
    `)
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

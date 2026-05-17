const router = require('express').Router()
const { pool } = require('../../db')

// GET /api/traffic — latest snapshot per source
router.get('/', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT
        source,
        SUM(sessions)                              AS sessions,
        SUM(page_views)                            AS page_views,
        ROUND(AVG(bounce_rate)::numeric, 2)        AS bounce_rate,
        ROUND(AVG(avg_duration)::numeric, 0)       AS avg_duration
      FROM fact_traffic
      WHERE recorded_at >= NOW() - INTERVAL '24 hours'
      GROUP BY source
      ORDER BY sessions DESC
    `)
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

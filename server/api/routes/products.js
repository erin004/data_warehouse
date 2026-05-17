const router = require('express').Router()
const { pool } = require('../../db')

// GET /api/products?category=&limit=&sort=revenue_est|rating|price
router.get('/', async (req, res) => {
  try {
    const { category, limit = 100, sort = 'revenue_est' } = req.query
    const ALLOWED_SORT = ['revenue_est', 'rating', 'price', 'stock', 'discount_pct']
    const sortCol = ALLOWED_SORT.includes(sort) ? sort : 'revenue_est'

    const conditions = []
    const params     = []

    if (category) {
      params.push(category)
      conditions.push(`d.category = $${params.length}`)
    }

    params.push(parseInt(limit))
    const where = conditions.length ? `WHERE ${conditions.join(' AND ')}` : ''

    const { rows } = await pool.query(`
      SELECT
        d.product_id, d.title, d.category, d.brand, d.thumbnail,
        m.price, m.rating, m.stock, m.discount_pct, m.revenue_est, m.recorded_at
      FROM dim_products d
      JOIN LATERAL (
        SELECT * FROM fact_product_metrics
        WHERE product_id = d.product_id
        ORDER BY recorded_at DESC LIMIT 1
      ) m ON true
      ${where}
      ORDER BY m.${sortCol} DESC
      LIMIT $${params.length}
    `, params)

    res.json({ data: rows, count: rows.length })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET /api/products/categories
router.get('/categories', async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT category, COUNT(*) AS count FROM dim_products GROUP BY category ORDER BY count DESC`
    )
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// GET /api/products/trend
router.get('/trend', async (req, res) => {
  try {
    const { rows } = await pool.query(`
      SELECT
        d.category,
        DATE_TRUNC('hour', m.recorded_at) AS hour,
        ROUND(AVG(m.revenue_est)::numeric, 2)  AS avg_revenue,
        ROUND(AVG(m.rating)::numeric, 2)        AS avg_rating,
        COUNT(*)                                AS data_points
      FROM fact_product_metrics m
      JOIN dim_products d ON d.product_id = m.product_id
      GROUP BY d.category, DATE_TRUNC('hour', m.recorded_at)
      ORDER BY hour DESC
      LIMIT 300
    `)
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

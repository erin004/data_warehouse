const router = require('express').Router()
const { runPipeline } = require('../../etl/pipeline')
const { pool } = require('../../db')

// POST /api/pipeline/run — manually trigger ETL
router.post('/run', async (req, res) => {
  // respond immediately, run in background
  res.json({ message: 'Pipeline triggered', started_at: new Date() })
  runPipeline()
})

// GET /api/pipeline/logs
router.get('/logs', async (req, res) => {
  try {
    const { rows } = await pool.query(
      `SELECT * FROM pipeline_logs ORDER BY ran_at DESC LIMIT 20`
    )
    res.json({ data: rows })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router

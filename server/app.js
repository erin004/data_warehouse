require('dotenv').config()
const express  = require('express')
const cors     = require('cors')
const path     = require('path')
const { initDB }        = require('./db')
const { runPipeline }   = require('./etl/pipeline')
const { startScheduler} = require('./scheduler')

const app = express()

// ── Middleware ───────────────────────────────────────────────
app.use(cors({ origin: process.env.NODE_ENV === 'production' ? false : '*' }))
app.use(express.json())

// ── API Routes ───────────────────────────────────────────────
app.use('/api/summary',  require('./api/routes/summary'))
app.use('/api/products', require('./api/routes/products'))
app.use('/api/social',   require('./api/routes/social'))
app.use('/api/traffic',  require('./api/routes/traffic'))
app.use('/api/ads',      require('./api/routes/ads'))
app.use('/api/pipeline', require('./api/routes/pipeline'))

// ── Health ───────────────────────────────────────────────────
app.get('/api/health', (_, res) => res.json({ status: 'ok', time: new Date() }))

// ── Serve React build in production ─────────────────────────
if (process.env.NODE_ENV === 'production') {
  const distPath = path.join(__dirname, '../client/dist')
  app.use(express.static(distPath))
  app.get('*', (_, res) => res.sendFile(path.join(distPath, 'index.html')))
}

// ── Boot ─────────────────────────────────────────────────────
const PORT = process.env.PORT || 3001

const start = async () => {
  try {
    await initDB()
    await runPipeline()   // seed data on first boot
    startScheduler()
    app.listen(PORT, () => {
      console.log(`\n🚀 Server running on http://localhost:${PORT}`)
      console.log(`   API: http://localhost:${PORT}/api/health\n`)
    })
  } catch (err) {
    console.error('Failed to start:', err.message)
    process.exit(1)
  }
}

start()

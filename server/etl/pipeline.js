const { pool } = require('../db')
const { extractProducts } = require('./extractors/products')
const { extractSocial }   = require('./extractors/social')
const { extractTraffic }  = require('./extractors/traffic')
const { extractAds }      = require('./extractors/ads')
const { extractBehavior } = require('./extractors/behavior')
const {
  transformProducts, transformSocial,
  transformTraffic, transformAds, transformBehavior,
} = require('./transform')
const { loadProducts, loadSocial, loadTraffic, loadAds, loadBehavior } = require('./load')

const runPipeline = async () => {
  const start = Date.now()
  console.log(`\n🚀 Pipeline started — ${new Date().toISOString()}`)

  try {
    console.log('📦 Products...')
    await loadProducts(transformProducts(await extractProducts()))

    console.log('📱 Social...')
    await loadSocial(transformSocial(await extractSocial()))

    console.log('🌐 Traffic...')
    await loadTraffic(transformTraffic(await extractTraffic()))

    console.log('📣 Competitor Ads...')
    await loadAds(transformAds(await extractAds()))

    console.log('👤 Customer Behavior...')
    await loadBehavior(transformBehavior(await extractBehavior()))

    const duration = Date.now() - start
    await pool.query(
      `INSERT INTO pipeline_logs (status, message, duration_ms) VALUES ($1,$2,$3)`,
      ['success', 'All sources completed', duration]
    )
    console.log(`✅ Pipeline done in ${duration}ms\n`)
    return { success: true, duration }

  } catch (err) {
    const duration = Date.now() - start
    await pool.query(
      `INSERT INTO pipeline_logs (status, message, duration_ms) VALUES ($1,$2,$3)`,
      ['error', err.message, duration]
    ).catch(() => {})
    console.error('❌ Pipeline error:', err.message)
    return { success: false, error: err.message, duration }
  }
}

module.exports = { runPipeline }

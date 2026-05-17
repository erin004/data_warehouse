const cron = require('node-cron')
const { runPipeline } = require('../etl/pipeline')

const startScheduler = () => {
  // Every 6 hours: 00:00, 06:00, 12:00, 18:00
  cron.schedule('0 */6 * * *', async () => {
    console.log('⏰ Scheduled ETL triggered')
    await runPipeline()
  })

  console.log('📅 Scheduler active — runs every 6 hours')
}

module.exports = { startScheduler }

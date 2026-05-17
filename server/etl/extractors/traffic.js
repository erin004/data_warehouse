const axios = require('axios')

const SOURCES = [
  { source: 'organic',  sessionMult: 0.35, pgMult: 3.2, bounce: 38, dur: 185 },
  { source: 'paid',     sessionMult: 0.20, pgMult: 2.1, bounce: 55, dur: 90  },
  { source: 'social',   sessionMult: 0.18, pgMult: 1.8, bounce: 62, dur: 75  },
  { source: 'referral', sessionMult: 0.15, pgMult: 2.8, bounce: 42, dur: 155 },
  { source: 'direct',   sessionMult: 0.12, pgMult: 2.5, bounce: 32, dur: 210 },
]

const extractTraffic = async () => {
  const { data } = await axios.get('https://dummyjson.com/users?limit=1')
  const baseVisitors = 12000 + Math.floor(Math.random() * 3000)

  return SOURCES.map(s => ({
    source:       s.source,
    sessions:     Math.floor(baseVisitors * s.sessionMult),
    page_views:   Math.floor(baseVisitors * s.sessionMult * s.pgMult),
    bounce_rate:  parseFloat((s.bounce + (Math.random() * 8 - 4)).toFixed(2)),
    avg_duration: s.dur + Math.floor(Math.random() * 30 - 15),
  }))
}

module.exports = { extractTraffic }

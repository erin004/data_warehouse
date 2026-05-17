const COMPETITORS = ['BrandAlpha', 'BrandBeta', 'BrandGamma', 'BrandDelta']
const PLATFORMS   = ['Google Ads', 'Meta Ads', 'TikTok Ads', 'Twitter Ads']
const AD_TYPES    = ['search', 'display', 'video', 'shopping']

const extractAds = async () => {
  return COMPETITORS.flatMap(comp =>
    PLATFORMS.map(platform => ({
      competitor:  comp,
      platform,
      ad_type:     AD_TYPES[Math.floor(Math.random() * AD_TYPES.length)],
      est_spend:   parseFloat((Math.random() * 45000 + 5000).toFixed(2)),
      impressions: Math.floor(Math.random() * 600000 + 50000),
    }))
  )
}

module.exports = { extractAds }

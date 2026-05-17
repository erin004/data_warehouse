// ============================================================
// Transform — normalize raw API data before loading to DB
// ============================================================

const transformProducts = (raw) =>
  raw.map(p => ({
    product_id:   p.id,
    title:        p.title?.slice(0, 200) || 'Unknown',
    category:     p.category || 'uncategorized',
    brand:        p.brand || 'Unknown',
    thumbnail:    p.thumbnail || null,
    price:        parseFloat(p.price)               || 0,
    rating:       parseFloat(p.rating)              || 0,
    stock:        parseInt(p.stock)                 || 0,
    discount_pct: parseFloat(p.discountPercentage)  || 0,
    revenue_est:  parseFloat(
      (p.price * (1 - (p.discountPercentage || 0) / 100) * (p.stock * 0.3)).toFixed(2)
    ),
  }))

const transformSocial = (raw) =>
  raw.map(p => ({
    ...p,
    engagement_rate: parseFloat(
      (((p.likes + p.comments + p.shares) / Math.max(p.reach, 1)) * 100).toFixed(2)
    ),
  }))

const transformTraffic  = (raw) => raw
const transformAds      = (raw) => raw
const transformBehavior = (raw) => raw

module.exports = {
  transformProducts,
  transformSocial,
  transformTraffic,
  transformAds,
  transformBehavior,
}

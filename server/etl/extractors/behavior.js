const axios = require('axios')

const extractBehavior = async () => {
  const { data } = await axios.get('https://dummyjson.com/carts?limit=50')
  const events = []

  for (const cart of data.carts) {
    for (const product of cart.products) {
      // simulate funnel: view → cart → (sometimes) purchase
      events.push({ user_id: cart.userId, action: 'view',     product_id: product.id, session_id: `sess_${cart.id}_v` })
      events.push({ user_id: cart.userId, action: 'cart',     product_id: product.id, session_id: `sess_${cart.id}_c` })
      if (cart.id % 3 !== 0) {
        events.push({ user_id: cart.userId, action: 'purchase', product_id: product.id, session_id: `sess_${cart.id}_p` })
      }
    }
  }

  return events
}

module.exports = { extractBehavior }

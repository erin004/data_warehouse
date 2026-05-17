const axios = require('axios')

const extractProducts = async () => {
  const { data } = await axios.get('https://dummyjson.com/products?limit=100&select=id,title,category,brand,price,rating,stock,discountPercentage,thumbnail')
  return data.products
}

module.exports = { extractProducts }

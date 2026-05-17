const axios = require('axios')

const PLATFORMS = ['instagram', 'twitter', 'tiktok', 'youtube', 'facebook']

const extractSocial = async () => {
  const { data } = await axios.get('https://dummyjson.com/posts?limit=60')
  return data.posts.map(p => ({
    post_id:  String(p.id),
    platform: PLATFORMS[p.id % PLATFORMS.length],
    likes:    p.reactions?.likes    ?? Math.floor(Math.random() * 8000 + 200),
    dislikes: p.reactions?.dislikes ?? Math.floor(Math.random() * 200),
    comments: p.tags.length * 15   + Math.floor(Math.random() * 50),
    shares:   Math.floor((p.views ?? 10000) / 8),
    reach:    p.views              ?? Math.floor(Math.random() * 80000 + 5000),
  }))
}

module.exports = { extractSocial }

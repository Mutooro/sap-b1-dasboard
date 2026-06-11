/**
 * Cache Configuration
 */
module.exports = {
  enabled: !!process.env.REDIS_URL,
  redisUrl: process.env.REDIS_URL,
  defaultTTL: parseInt(process.env.CACHE_TTL, 10) || 60, // seconds
  keys: {
    dashboard: 'dashboard:kpi',
    orders: 'orders:list',
    orderDetail: (id) => `orders:${id}`,
    customers: 'customers:list',
    items: 'items:list',
  },
};

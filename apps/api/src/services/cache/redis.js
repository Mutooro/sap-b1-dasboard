const Redis = require('ioredis');
const cacheConfig = require('../../config/cache');

/**
 * Redis Cache Service (optional)
 */
class CacheService {
  constructor() {
    if (cacheConfig.enabled && cacheConfig.redisUrl) {
      this.client = new Redis(cacheConfig.redisUrl);
      this.client.on('connect', () => console.log('\u2705 Redis connected'));
      this.client.on('error', (err) => console.error('\u274C Redis error:', err.message));
    } else {
      console.log('\u26A0 Redis not configured, cache disabled');
      this.client = null;
    }
  }

  isEnabled() {
    return !!this.client;
  }

  async get(key) {
    if (!this.isEnabled()) return null;
    const value = await this.client.get(key);
    return value ? JSON.parse(value) : null;
  }

  async set(key, value, ttl = cacheConfig.defaultTTL) {
    if (!this.isEnabled()) return;
    await this.client.setex(key, ttl, JSON.stringify(value));
  }

  async del(key) {
    if (!this.isEnabled()) return;
    await this.client.del(key);
  }

  async flush() {
    if (!this.isEnabled()) return;
    await this.client.flushdb();
  }
}

module.exports = { cache: new CacheService() };

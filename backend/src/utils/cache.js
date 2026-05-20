const cache = new Map();

class CacheService {
  static set(key, value, ttl = 300) {
    const expiresAt = Date.now() + ttl * 1000;
    cache.set(key, { value, expiresAt });
  }

  static get(key) {
    const data = cache.get(key);
    if (!data) return null;

    if (Date.now() > data.expiresAt) {
      cache.delete(key);
      return null;
    }
    return data.value;
  }

  static delete(key) {
    cache.delete(key);
  }

  static clear() {
    cache.clear();
  }

  static getMetrics() {
    return {
      size: cache.size
    };
  }
}

module.exports = CacheService;

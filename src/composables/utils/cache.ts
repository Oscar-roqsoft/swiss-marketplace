// utils/cache.ts

/**
 * Returns true if data is still fresh.
 * @param lastFetched - timestamp (ms) of last fetch
 * @param ttlMs       - time-to-live in ms
 */
export const isFresh = (lastFetched: number, ttlMs: number): boolean => {
    if (!lastFetched) return false
    return Date.now() - lastFetched < ttlMs
  }
  
  /**
   * Cache policy object. Actions import this to know TTLs.
   */
  export const CACHE_TTL = {
    categories:    10 * 60 * 1000,   // 10 min
    products:      2 * 60 * 1000,    // 2 min
    product:       5 * 60 * 1000,    // 5 min
    cart:          30 * 1000,        // 30 sec
    wishlist:      30 * 1000,        // 30 sec
    orders:        1 * 60 * 1000,    // 1 min
    order:         2 * 60 * 1000,    // 2 min
    wallet:        30 * 1000,        // 30 sec
    addresses:     5 * 60 * 1000,    // 5 min
    reviews:       2 * 60 * 1000,    // 2 min
  }
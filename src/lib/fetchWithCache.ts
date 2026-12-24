"use client";

const CACHE_PREFIX = 'shonenx_cache_';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes to stay well under API rate limits

const inFlight = new Map<string, Promise<any>>();

export async function loadWithCache<T>(key: string, load: () => Promise<T>): Promise<T> {
  const cacheKey = `${CACHE_PREFIX}${key}`;
  let staleData: T | null = null;

  try {
    const cachedItem = localStorage.getItem(cacheKey);
    if (cachedItem) {
      const { data, timestamp } = JSON.parse(cachedItem);
      staleData = data;
      if (Date.now() - timestamp <= CACHE_DURATION) {
        return data;
      }
    }
  } catch (error) {
    console.warn('Cache parsing error:', error);
  }

  // Deduplicate concurrent requests for the same cache key
  const existing = inFlight.get(cacheKey);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const data = await Promise.resolve().then(load);
      try {
        localStorage.setItem(
          cacheKey,
          JSON.stringify({ data, timestamp: Date.now() })
        );
      } catch (error) {
        console.warn('Cache saving error:', error);
      }
      return data;
    } catch (err) {
      // Fall back to stale cached data instead of breaking UI if rate-limited/offline
      if (staleData !== null) {
        return staleData;
      }
      throw err;
    } finally {
      inFlight.delete(cacheKey);
    }
  })();

  inFlight.set(cacheKey, promise);
  return promise;
}

export function fetchWithCache(url: string, options?: RequestInit) {
  return loadWithCache(url, async () => {
    const response = await fetch(url, options);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  });
}

"use client";

const CACHE_PREFIX = 'shonenx_cache_';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes to stay well under API rate limits

const inFlight = new Map<string, Promise<any>>();

export async function fetchWithCache(url: string, options?: RequestInit) {
  const cacheKey = `${CACHE_PREFIX}${url}`;
  let staleData: any = null;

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

  // Deduplicate concurrent requests for the same URL (e.g. Hero + Downloads)
  const existing = inFlight.get(cacheKey);
  if (existing) return existing;

  const promise = (async () => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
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

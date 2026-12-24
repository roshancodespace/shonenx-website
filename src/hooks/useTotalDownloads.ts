"use client";
import { useState, useEffect } from 'react';
import { loadWithCache } from '../lib/fetchWithCache';

const RELEASES_URL = 'https://api.github.com/repos/roshancodespace/ShonenX/releases';
const PAGE_SIZE = 100;

async function fetchTotalDownloads() {
  let total = 0;
  const seenAssets = new Set<number>();

  for (let page = 1; ; page++) {
    const response = await fetch(`${RELEASES_URL}?per_page=${PAGE_SIZE}&page=${page}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const releases = await response.json();
    if (!Array.isArray(releases)) {
      throw new Error('Invalid GitHub releases response');
    }

    for (const release of releases) {
      if (!Array.isArray(release?.assets)) {
        throw new Error('Invalid GitHub release assets');
      }

      for (const asset of release.assets) {
        if (!Number.isSafeInteger(asset?.id) || !Number.isSafeInteger(asset?.download_count) || asset.download_count < 0) {
          throw new Error('Invalid GitHub release asset');
        }
        if (!seenAssets.has(asset.id)) {
          seenAssets.add(asset.id);
          total += asset.download_count;
        }
      }
    }

    if (releases.length < PAGE_SIZE) return total;
  }
}

export function useTotalDownloads() {
  const [downloads, setDownloads] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    loadWithCache(`total-downloads:${RELEASES_URL}`, fetchTotalDownloads)
      .then(total => {
        if (active) setDownloads(total);
      })
      .catch(err => {
        console.error("Failed to fetch downloads", err);
      });

    return () => { active = false; };
  }, []);

  return downloads;
}

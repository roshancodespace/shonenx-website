"use client";
import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  BellRing,
  Download,
  Layers,
  Palette,
  Puzzle,
  RefreshCw,
} from 'lucide-react';
import Link from 'next/link';

const capabilities = [
  {
    index: "01",
    icon: RefreshCw,
    title: "Track everywhere.",
    description:
      "Sync AniList, MyAnimeList, Kitsu, Simkl, and Trakt. Link one title to multiple trackers at once, or turn on Auto Tracker Linking in Settings.",
    meta: "AniList · MAL · Kitsu · Simkl · Trakt",
  },
  {
    index: "02",
    icon: Puzzle,
    title: "ShonenX Extension Runtime.",
    description:
      "Powered by our own open-source shonenx_extension_runtime—supporting Aniyomi, Tachiyomi, Mihon, Kotatsu, and CloudStream with zero pre-installed sources.",
    href: "https://github.com/roshancodespace/shonenx_extension_runtime",
    linkLabel: "View runtime",
  },
  {
    index: "03",
    icon: Download,
    title: "Offline downloads.",
    description:
      "Download anime episodes, manga chapters, or entire volumes directly to local storage with a built-in batch queue.",
    href: "#download",
    linkLabel: "Get the app",
  },
  {
    index: "04",
    icon: BellRing,
    title: "Airing alerts.",
    description:
      "Subscribe to airing anime seasons or individual episodes and get notified the moment a new release goes live.",
    meta: "Season & Episode Alerts",
  },
  {
    index: "05",
    icon: Palette,
    title: "Deep customization.",
    description:
      "Tune layouts, AMOLED dark mode, reader directions, and player controls—or apply online pre-made looks in Theme > Theme Presets.",
    meta: "Theme > Theme Presets",
  },
  {
    index: "06",
    icon: Layers,
    title: "Every format, zero bloat.",
    description:
      "Anime, TV shows, movies, manga, and webtoons in one native, GPL-3.0 open-source client with zero ads and zero telemetry.",
    href: "/formats",
    linkLabel: "Supported formats",
  },
];

export function Features() {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section id="features" className="py-14 md:py-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-2">
              Capabilities
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[0.95] text-on-surface">
              Built for fans,{' '}
              <span className="text-on-surface-variant">not ad networks.</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-on-surface-variant max-w-xs leading-relaxed">
            Multi-tracker sync, offline downloads, airing alerts, and deep customization.
          </p>
        </motion.div>

        <div
          onMouseLeave={() => setHoveredIdx(null)}
          className="flex flex-col gap-[3px]"
        >
          {capabilities.map((item, idx) => {
            const Icon = item.icon;
            const isHovered = hoveredIdx === idx;
            const isFirst = idx === 0;
            const isLast = idx === capabilities.length - 1;
            const radiusClass = isFirst
              ? 'rounded-t-[26px] rounded-b-[6px]'
              : isLast
              ? 'rounded-t-[6px] rounded-b-[26px]'
              : 'rounded-[6px]';

            return (
              <motion.article
                key={item.index}
                onMouseEnter={() => setHoveredIdx(idx)}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.035, ease: [0.2, 0, 0, 1] }}
                className={`relative py-5 md:py-6 px-5 md:px-7 bg-surface-low/70 backdrop-blur-md transition-colors grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center overflow-hidden ${radiusClass}`}
              >
                {isHovered && (
                  <motion.div
                    layoutId={shouldReduceMotion ? undefined : "feature-hover-pill"}
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className={`pointer-events-none absolute inset-0 bg-surface-container/80 -z-10 ${radiusClass}`}
                  />
                )}
                <div className="md:col-span-1 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                    <Icon size={15} />
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">
                    {item.index}
                  </span>
                </div>
                <div className="md:col-span-4">
                  <h3 className="font-display font-bold text-xl md:text-2xl tracking-[-0.02em] text-on-surface">
                    {item.title}
                  </h3>
                </div>
                <div className="md:col-span-4">
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="md:col-span-3 flex md:justify-end">
                  {item.href ? (
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-1.5 rounded-full bg-surface-container/90 hover:bg-surface-high px-4 py-2 font-mono text-[11px] text-on-surface hover:text-shonen-red transition-colors"
                    >
                      {item.linkLabel} <ArrowRight size={12} />
                    </Link>
                  ) : (
                    <span className="font-mono text-[11px] text-on-surface-variant md:text-right">
                      {item.meta}
                    </span>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

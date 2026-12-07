"use client";
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  Clapperboard,
  Film,
  Palette,
  Puzzle,
  RefreshCw,
  ScrollText,
  Tv,
} from 'lucide-react';
import Link from 'next/link';

const formats = [
  {
    index: "01",
    title: "Anime",
    icon: Tv,
    description:
      "Stream episodes with low-latency native players, sub & dub switching, offline batch downloads, and season/episode airing alerts.",
    meta: "1080p · Sub & Dub · Offline",
  },
  {
    index: "02",
    title: "TV Shows",
    icon: Clapperboard,
    description:
      "Track and watch TV series seamlessly with full Simkl and Trakt sync, episode progress tracking, and airing reminders.",
    meta: "Simkl · Trakt · Airing Alerts",
  },
  {
    index: "03",
    title: "Movies",
    icon: Film,
    description:
      "Watch and scrobble anime films and feature movies directly through connected Simkl and Trakt libraries or offline storage.",
    meta: "Simkl · Trakt · Offline",
  },
  {
    index: "04",
    title: "Manga",
    icon: BookOpen,
    description:
      "Read right-to-left or left-to-right pages with single/double-page modes, crisp scaling, and full chapter or volume downloads.",
    meta: "RTL / LTR · Chapters · Volumes",
  },
  {
    index: "05",
    title: "Manhwa & Webtoons",
    icon: ScrollText,
    description:
      "Continuous vertical long-strip reading mode with smart chapter preloading, custom padding, and batch offline saving.",
    meta: "Long Strip · Vertical Scroll",
  },
];

const ecosystemRows = [
  {
    icon: RefreshCw,
    label: "Trackers",
    title: "AniList, MAL, Kitsu, Simkl & Trakt.",
    description:
      "Link one title to multiple trackers at once, or enable Auto Tracker Linking in Settings.",
  },
  {
    icon: Puzzle,
    label: "Extensions",
    title: "6 supported engines.",
    description:
      "Aniyomi, Tachiyomi, Mihon, Kotatsu, CloudStream, and Stremio. Zero pre-installed sources.",
  },
  {
    icon: Palette,
    label: "Themes",
    title: "Online Theme Presets.",
    description:
      "Apply community-made themes in Theme > Theme Presets alongside AMOLED and custom layouts.",
  },
];

export function FormatsList() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="pt-10 pb-24 min-h-screen">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-surface-low/70 backdrop-blur-md hover:bg-surface-container px-4 py-2 font-mono text-xs text-on-surface-variant hover:text-on-surface transition-colors mb-10"
        >
          <ArrowLeft size={14} /> Back
        </Link>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-3">
              Media
            </span>
            <h1 className="font-display font-bold text-5xl sm:text-7xl tracking-[-0.04em] leading-[0.92] text-on-surface">
              Supported{' '}
              <span className="text-on-surface-variant">Formats.</span>
            </h1>
          </div>
          <p className="font-sans text-sm text-on-surface-variant max-w-sm leading-relaxed">
            Anime, TV shows, movies, manga, and webtoons unified in one client—synced across all five trackers.
          </p>
        </motion.div>

        <div className="flex flex-col gap-[3px] mb-10">
          {formats.map((fmt, idx) => {
            const Icon = fmt.icon;
            const isFirst = idx === 0;
            const isLast = idx === formats.length - 1;
            const radiusClass = isFirst
              ? 'rounded-t-[26px] rounded-b-[6px]'
              : isLast
              ? 'rounded-t-[6px] rounded-b-[26px]'
              : 'rounded-[6px]';

            return (
              <motion.article
                key={fmt.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.2, 0, 0, 1] }}
                className={`py-5 md:py-6 px-5 md:px-7 bg-surface-low/70 backdrop-blur-md hover:bg-surface-container/75 transition-colors grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 items-start md:items-center ${radiusClass}`}
              >
                <div className="md:col-span-1 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                    <Icon size={15} />
                  </span>
                  <span className="font-mono text-xs text-on-surface-variant">
                    {fmt.index}
                  </span>
                </div>
                <div className="md:col-span-3">
                  <h2 className="font-display font-bold text-xl md:text-2xl tracking-tight text-on-surface">
                    {fmt.title}
                  </h2>
                </div>
                <div className="md:col-span-5">
                  <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                    {fmt.description}
                  </p>
                </div>
                <div className="md:col-span-3 flex md:justify-end">
                  <span className="font-mono text-[11px] text-on-surface-variant md:text-right">
                    {fmt.meta}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[3px]">
          {ecosystemRows.map((row, idx) => {
            const Icon = row.icon;
            const radiusClass =
              idx === 0
                ? 'rounded-t-[26px] rounded-b-[6px] md:rounded-l-[26px] md:rounded-r-[6px]'
                : idx === ecosystemRows.length - 1
                ? 'rounded-t-[6px] rounded-b-[26px] md:rounded-r-[26px] md:rounded-l-[6px]'
                : 'rounded-[6px]';

            return (
              <motion.div
                key={row.label}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.2, 0, 0, 1] }}
                className={`bg-surface-low/70 backdrop-blur-md p-6 md:p-8 flex flex-col gap-3 ${radiusClass}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                    <Icon size={15} />
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-widest text-on-surface-variant">
                    {row.label}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg md:text-xl text-on-surface">
                  {row.title}
                </h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  {row.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  Clapperboard,
  Film,
  ScrollText,
  Tv,
} from 'lucide-react';
import Link from 'next/link';
import { SpotlightTile } from './SpotlightTile';
import { Compatibility } from './Compatibility';

const ease = [0.2, 0, 0, 1] as const;

const formats = [
  {
    index: "01",
    title: "Anime",
    icon: Tv,
    description: "Native player, sub & dub switching, offline batches, airing alerts.",
    meta: "1080p · Sub & Dub · Offline",
  },
  {
    index: "02",
    title: "TV Shows",
    icon: Clapperboard,
    description: "Episode tracking, progress sync, and release reminders.",
    meta: "Simkl · Trakt · Alerts",
  },
  {
    index: "03",
    title: "Movies",
    icon: Film,
    description: "Anime films and feature movies, online or offline.",
    meta: "Simkl · Trakt · Offline",
  },
  {
    index: "04",
    title: "Manga",
    icon: BookOpen,
    description: "RTL/LTR, single or double page, chapter and volume downloads.",
    meta: "RTL / LTR · Volumes",
  },
  {
    index: "05",
    title: "Manhwa & Webtoons",
    icon: ScrollText,
    description: "Long-strip vertical scrolling with smart preloading and batch saving.",
    meta: "Long Strip · Vertical",
  },
];

export function FormatsList() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="pt-10 pb-16 min-h-screen">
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
          transition={{ duration: 0.4, ease }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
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
          <p className="font-sans text-sm text-on-surface-variant max-w-xs leading-relaxed">
            Every format unified in one clean, open-source client.
          </p>
        </motion.div>

        <div className="flex flex-col gap-[3px] mb-10">
          {/* Row 1: 2 featured video formats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-[3px]">
            {formats.slice(0, 2).map((fmt, idx) => {
              const Icon = fmt.icon;
              const radiusClass =
                idx === 0
                  ? 'rounded-t-[26px] rounded-b-[6px] md:rounded-tl-[26px] md:rounded-tr-[6px] md:rounded-b-[6px]'
                  : 'rounded-[6px] md:rounded-tr-[26px] md:rounded-tl-[6px] md:rounded-b-[6px]';

              return (
                <SpotlightTile
                  key={fmt.title}
                  delay={idx * 0.04}
                  className={`bg-surface-low/70 hover:bg-surface-container/75 backdrop-blur-md transition-colors p-6 md:p-8 flex flex-col justify-between gap-8 min-h-[190px] ${radiusClass}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                        <Icon size={15} />
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        {fmt.index}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
                      {fmt.meta}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-2xl md:text-3xl tracking-[-0.025em] text-on-surface mb-1.5">
                      {fmt.title}
                    </h2>
                    <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                      {fmt.description}
                    </p>
                  </div>
                </SpotlightTile>
              );
            })}
          </div>

          {/* Row 2: 3 equal format tiles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[3px]">
            {formats.slice(2).map((fmt, idx) => {
              const Icon = fmt.icon;
              const radiusClass =
                idx === 0
                  ? 'rounded-[6px] md:rounded-bl-[26px]'
                  : idx === 2
                  ? 'rounded-t-[6px] rounded-b-[26px] md:rounded-bl-[6px] md:rounded-br-[26px]'
                  : 'rounded-[6px]';

              return (
                <SpotlightTile
                  key={fmt.title}
                  delay={0.06 + idx * 0.04}
                  className={`bg-surface-low/70 hover:bg-surface-container/75 backdrop-blur-md transition-colors p-6 md:p-7 flex flex-col justify-between gap-7 min-h-[175px] ${radiusClass}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                        <Icon size={15} />
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        {fmt.index}
                      </span>
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
                      {fmt.meta}
                    </span>
                  </div>
                  <div>
                    <h2 className="font-display font-bold text-xl md:text-2xl tracking-[-0.02em] text-on-surface mb-1.5">
                      {fmt.title}
                    </h2>
                    <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                      {fmt.description}
                    </p>
                  </div>
                </SpotlightTile>
              );
            })}
          </div>
        </div>
      </div>

      {/* Reuse open-canvas Editorial Trackers & Engines showcase (no duplicate verbose cards) */}
      <Compatibility />
    </section>
  );
}

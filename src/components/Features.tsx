"use client";
import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  BellRing,
  BookOpen,
  Clapperboard,
  Download,
  Film,
  Layers,
  Palette,
  Puzzle,
  RefreshCw,
  ScrollText,
  Tv,
} from 'lucide-react';
import Link from 'next/link';
import { SpotlightTile } from './SpotlightTile';

const ease = [0.2, 0, 0, 1] as const;

const formats = [
  { id: 'anime', label: 'Anime', icon: Tv },
  { id: 'tv', label: 'TV', icon: Clapperboard },
  { id: 'movies', label: 'Movies', icon: Film },
  { id: 'manga', label: 'Manga', icon: BookOpen },
  { id: 'webtoons', label: 'Webtoons', icon: ScrollText },
];

export function Features() {
  const shouldReduceMotion = useReducedMotion();
  const [hoveredFormat, setHoveredFormat] = useState<string | null>(null);

  return (
    <section id="features" className="py-14 md:py-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4, ease }}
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
            Sync, offline queues, alerts, and presets.
          </p>
        </motion.div>

        <div className="flex flex-col gap-[3px]">
          {/* Row 1: 7 / 5 asymmetric bento */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-[3px]">
            <SpotlightTile
              className="md:col-span-7 bg-surface-low/70 hover:bg-surface-container/75 backdrop-blur-md transition-colors p-6 md:p-8 rounded-t-[26px] rounded-b-[6px] md:rounded-tl-[26px] md:rounded-tr-[6px] md:rounded-b-[6px] flex flex-col justify-between gap-8 min-h-[190px]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                    <RefreshCw size={15} />
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-variant">01</span>
                </div>
                <Link
                  href="#compatibility"
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-container/90 hover:bg-surface-high px-3.5 py-1.5 font-mono text-[11px] text-on-surface hover:text-shonen-red transition-colors"
                >
                  Trackers <ArrowRight size={11} />
                </Link>
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl md:text-3xl tracking-[-0.025em] text-on-surface mb-2">
                  Multi-tracker sync.
                </h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed max-w-md">
                  Link one title across lists with optional Auto-Link.
                </p>
              </div>
            </SpotlightTile>

            <SpotlightTile
              delay={0.04}
              className="md:col-span-5 bg-surface-low/70 hover:bg-surface-container/75 backdrop-blur-md transition-colors p-6 md:p-8 rounded-[6px] md:rounded-tr-[26px] md:rounded-tl-[6px] md:rounded-b-[6px] flex flex-col justify-between gap-8 min-h-[190px]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                    <Puzzle size={15} />
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-variant">02</span>
                </div>
                <a
                  href="https://github.com/roshancodespace/shonenx_extension_runtime"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-container/90 hover:bg-surface-high px-3.5 py-1.5 font-mono text-[11px] text-on-surface hover:text-shonen-red transition-colors"
                >
                  Runtime <ArrowRight size={11} />
                </a>
              </div>
              <div>
                <h3 className="font-display font-bold text-2xl md:text-3xl tracking-[-0.025em] text-on-surface mb-2">
                  Extension runtime.
                </h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  Ships clean. Zero pre-installed sources.
                </p>
              </div>
            </SpotlightTile>
          </div>

          {/* Row 2: 3 equal masonry tiles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-[3px]">
            <SpotlightTile
              delay={0.06}
              className="bg-surface-low/70 hover:bg-surface-container/75 backdrop-blur-md transition-colors p-6 md:p-7 rounded-[6px] flex flex-col justify-between gap-7 min-h-[175px]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                    <Download size={15} />
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-variant">03</span>
                </div>
                <Link
                  href="#download"
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-on-surface-variant hover:text-on-surface transition-colors"
                >
                  Get app <ArrowRight size={11} />
                </Link>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl md:text-2xl tracking-[-0.02em] text-on-surface mb-1.5">
                  Offline downloads.
                </h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  Batch-queue episodes, chapters, or full volumes.
                </p>
              </div>
            </SpotlightTile>

            <SpotlightTile
              delay={0.09}
              className="bg-surface-low/70 hover:bg-surface-container/75 backdrop-blur-md transition-colors p-6 md:p-7 rounded-[6px] flex flex-col justify-between gap-7 min-h-[175px]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                    <BellRing size={15} />
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-variant">04</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
                  Release pings
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl md:text-2xl tracking-[-0.02em] text-on-surface mb-1.5">
                  Airing alerts.
                </h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  Subscribe to seasons or single episodes.
                </p>
              </div>
            </SpotlightTile>

            <SpotlightTile
              delay={0.12}
              className="bg-surface-low/70 hover:bg-surface-container/75 backdrop-blur-md transition-colors p-6 md:p-7 rounded-[6px] flex flex-col justify-between gap-7 min-h-[175px]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                    <Palette size={15} />
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-variant">05</span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant">
                  Theme &gt; Presets
                </span>
              </div>
              <div>
                <h3 className="font-display font-bold text-xl md:text-2xl tracking-[-0.02em] text-on-surface mb-1.5">
                  Theme presets.
                </h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  AMOLED dark surfaces and online presets.
                </p>
              </div>
            </SpotlightTile>
          </div>

          {/* Row 3: Full-width format anchor bar */}
          <SpotlightTile
            delay={0.14}
            className="bg-surface-low/70 hover:bg-surface-container/75 backdrop-blur-md transition-colors p-6 md:p-7 rounded-t-[6px] rounded-b-[26px] flex flex-col md:flex-row md:items-center justify-between gap-5"
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2.5 shrink-0">
                <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red">
                  <Layers size={15} />
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant">06</span>
              </div>
              <h3 className="font-display font-bold text-xl md:text-2xl tracking-[-0.02em] text-on-surface">
                Every format.
              </h3>
            </div>

            <div
              onMouseLeave={() => setHoveredFormat(null)}
              className="flex flex-wrap items-center gap-x-4 gap-y-2.5"
            >
              {formats.map(({ id, label, icon: FormatIcon }, idx) => {
                const isActive = hoveredFormat === id;
                const isDimmed = hoveredFormat !== null && !isActive;
                return (
                  <React.Fragment key={id}>
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredFormat(id)}
                      onFocus={() => setHoveredFormat(id)}
                      onBlur={() => setHoveredFormat(null)}
                      className={`inline-flex items-center gap-2 cursor-default outline-none transition-all duration-200 ${
                        isDimmed
                          ? 'opacity-25 text-on-surface-variant'
                          : isActive
                          ? 'opacity-100 text-white'
                          : 'opacity-85 text-on-surface'
                      }`}
                    >
                      <motion.span
                        animate={
                          shouldReduceMotion
                            ? undefined
                            : { y: isActive ? -1.5 : 0, scale: isActive ? 1.08 : 1 }
                        }
                        transition={{ duration: 0.16, ease }}
                        className="shrink-0 flex items-center"
                      >
                        <FormatIcon size={15} />
                      </motion.span>
                      <span className="font-display font-semibold text-base tracking-[-0.015em]">
                        {label}
                      </span>
                    </button>
                    {idx < formats.length - 1 && (
                      <span
                        aria-hidden="true"
                        className="font-display text-sm text-white/15 select-none"
                      >
                        /
                      </span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <Link
              href="/formats"
              className="shrink-0 self-start md:self-auto inline-flex items-center gap-1.5 rounded-full bg-surface-container/90 hover:bg-surface-high px-4 py-2 font-mono text-[11px] text-on-surface hover:text-shonen-red transition-colors"
            >
              Formats <ArrowRight size={12} />
            </Link>
          </SpotlightTile>
        </div>
      </div>
    </section>
  );
}

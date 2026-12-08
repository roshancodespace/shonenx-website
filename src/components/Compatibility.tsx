"use client";
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Puzzle, RefreshCw } from 'lucide-react';

const trackers = [
  { name: "AniList", media: "Anime · Manga", note: "GraphQL two-way sync" },
  { name: "MyAnimeList", media: "Anime · Manga", note: "Official API sync" },
  { name: "Kitsu", media: "Anime · Manga", note: "Library & progress sync" },
  { name: "Simkl", media: "Anime · TV · Movies", note: "Watch history & lists" },
  { name: "Trakt", media: "Anime · TV · Movies", note: "Scrobble & list sync" },
];

const engines = [
  { name: "Aniyomi", media: "Anime", note: "Extension runtime" },
  { name: "Tachiyomi", media: "Manga", note: "Legacy & standard sources" },
  { name: "Mihon", media: "Manga", note: "Modern fork sources" },
  { name: "Kotatsu", media: "Manga · Webtoons", note: "Built-in catalog bridge" },
  { name: "CloudStream", media: "Anime · TV · Movies", note: "Video provider plugins" },
];

export function Compatibility() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="compatibility" className="py-14 md:py-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-2">
              Integrations
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[0.95] text-on-surface">
              Trackers &amp;{' '}
              <span className="text-on-surface-variant">engines.</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-on-surface-variant max-w-sm leading-relaxed">
            Link one title to multiple trackers at once—or enable Auto Tracker Linking in Settings—and bring your own extension sources.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[3px]">
          {/* Left: 5 Trackers */}
          <div className="lg:col-span-6 flex flex-col gap-[3px]">
            <div className="bg-surface-low/70 backdrop-blur-md px-6 py-4 rounded-t-[26px] rounded-b-[6px] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-container/90 flex items-center justify-center text-shonen-red">
                  <RefreshCw size={13} />
                </span>
                <span className="font-display font-semibold text-base text-on-surface">
                  5 Supported Trackers
                </span>
              </div>
              <span className="font-mono text-[11px] text-on-surface-variant">
                Multi-Link · Auto-Link
              </span>
            </div>

            {trackers.map((t, idx) => {
              const isLast = idx === trackers.length - 1;
              return (
                <div
                  key={t.name}
                  className={`bg-surface-low/70 backdrop-blur-md hover:bg-surface-container/75 transition-colors px-6 py-4 grid grid-cols-12 items-center gap-3 ${
                    isLast ? 'rounded-t-[6px] rounded-b-[26px]' : 'rounded-[6px]'
                  }`}
                >
                  <span className="col-span-4 font-display font-semibold text-sm text-on-surface">
                    {t.name}
                  </span>
                  <span className="col-span-4 font-mono text-[11px] text-on-surface-variant">
                    {t.media}
                  </span>
                  <span className="col-span-4 font-sans text-xs text-on-surface-variant text-right">
                    {t.note}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Right: 6 Extension Engines */}
          <div className="lg:col-span-6 flex flex-col gap-[3px] mt-3 lg:mt-0">
            <div className="bg-surface-low/70 backdrop-blur-md px-6 py-4 rounded-t-[26px] rounded-b-[6px] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded-lg bg-surface-container/90 flex items-center justify-center text-shonen-red">
                  <Puzzle size={13} />
                </span>
                <span className="font-display font-semibold text-base text-on-surface">
                  5 Extension Engines
                </span>
              </div>
              <a
                href="https://github.com/roshancodespace/shonenx_extension_runtime"
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] text-on-surface-variant hover:text-shonen-red transition-colors"
              >
                shonenx_extension_runtime
              </a>
            </div>

            {engines.map((e, idx) => {
              const isLast = idx === engines.length - 1;
              return (
                <div
                  key={e.name}
                  className={`bg-surface-low/70 backdrop-blur-md hover:bg-surface-container/75 transition-colors px-6 py-3.5 grid grid-cols-12 items-center gap-3 ${
                    isLast ? 'rounded-t-[6px] rounded-b-[26px]' : 'rounded-[6px]'
                  }`}
                >
                  <span className="col-span-4 font-display font-semibold text-sm text-on-surface">
                    {e.name}
                  </span>
                  <span className="col-span-4 font-mono text-[11px] text-on-surface-variant">
                    {e.media}
                  </span>
                  <span className="col-span-4 font-sans text-xs text-on-surface-variant text-right">
                    {e.note}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

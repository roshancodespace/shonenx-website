"use client";
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Globe, Puzzle, ServerOff } from 'lucide-react';

const items = [
  {
    num: "01",
    icon: ServerOff,
    title: "Service Nature",
    body: "ShonenX does not host, upload, or own any media. It is strictly a frontend client—we operate zero media servers.",
  },
  {
    num: "02",
    icon: Globe,
    title: "APIs & Metadata",
    body: "Covers, synopses, and schedules are fetched directly from public APIs including AniList, MyAnimeList, Kitsu, Simkl, and Trakt.",
  },
  {
    num: "03",
    icon: Puzzle,
    title: "User Extensions",
    body: "Third-party extensions (Aniyomi, Tachiyomi, Mihon, Kotatsu, CloudStream, Stremio) are installed and managed solely by users at their own discretion.",
  },
];

export function Disclaimer() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="disclaimer" className="py-14 md:py-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-2">
              Legal &amp; DMCA
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[0.95] text-on-surface">
              Disclaimer.
            </h2>
          </div>

          <div className="inline-flex items-center gap-[3px] self-start sm:self-auto">
            <a
              href="https://github.com/roshancodespace/ShonenX/blob/main/docs/privacy-policy.md"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-l-full rounded-r-[6px] bg-surface-low/80 hover:bg-surface-container px-4 py-2 font-mono text-[11px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              Privacy Policy
              <ArrowUpRight size={12} />
            </a>
            <a
              href="https://github.com/roshancodespace/ShonenX/blob/main/LICENSE"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-r-full rounded-l-[6px] bg-surface-low/80 hover:bg-surface-container px-4 py-2 font-mono text-[11px] text-on-surface-variant hover:text-on-surface transition-colors"
            >
              GNU GPL-3.0
              <ArrowUpRight size={12} />
            </a>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[3px]">
          {items.map((item, idx) => {
            const Icon = item.icon;
            const radiusClass =
              idx === 0
                ? 'rounded-t-[26px] rounded-b-[6px] md:rounded-l-[26px] md:rounded-r-[6px]'
                : idx === items.length - 1
                ? 'rounded-t-[6px] rounded-b-[26px] md:rounded-r-[26px] md:rounded-l-[6px]'
                : 'rounded-[6px]';

            return (
              <motion.div
                key={item.num}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.2, 0, 0, 1] }}
                className={`bg-surface-low/70 backdrop-blur-md hover:bg-surface-container/75 transition-colors p-6 md:p-8 flex flex-col gap-3 ${radiusClass}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                    <Icon size={15} />
                  </span>
                  <span className="font-mono text-[11px] text-on-surface-variant">
                    {item.num}
                  </span>
                </div>
                <h3 className="font-display font-semibold text-lg md:text-xl text-on-surface">
                  {item.title}
                </h3>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

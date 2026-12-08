"use client";
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  BellRing,
  Cpu,
  Download,
  Link2,
  Palette,
  Puzzle,
  ShieldCheck,
} from 'lucide-react';

const pillars = [
  {
    index: "01",
    icon: Link2,
    title: "Multi-Tracker & Auto-Link",
    description:
      "Track one title across AniList, MyAnimeList, Kitsu, Simkl, and Trakt at the same time. Enable Auto Tracker Linking in Settings to automatically match entries across connected services.",
    items: ["AniList", "MyAnimeList", "Kitsu", "Simkl", "Trakt"],
  },
  {
    index: "02",
    icon: Puzzle,
    title: "ShonenX Extension Runtime",
    description:
      "Built on roshancodespace/shonenx_extension_runtime to load Aniyomi, Tachiyomi, Mihon, Kotatsu, and CloudStream extensions. Ships as a clean shell with zero pre-installed sources.",
    items: ["Aniyomi", "Tachiyomi", "Mihon", "Kotatsu", "CloudStream"],
  },
  {
    index: "03",
    icon: Palette,
    title: "Themes, Offline & Alerts",
    description:
      "Browse and apply online pre-made themes in Theme > Theme Presets, queue offline episode and volume downloads, and subscribe to airing seasons or episodes for notifications.",
    items: ["Theme > Theme Presets", "Batch Downloads", "Airing Alerts"],
  },
];

export function Ecosystem() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="ecosystem" className="py-14 md:py-20">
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
              Under the Hood
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[0.95] text-on-surface">
              Built for control.{' '}
              <span className="text-on-surface-variant">Zero lock-in.</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-on-surface-variant max-w-sm leading-relaxed">
            Every tracker, extension runtime, theme preset, and offline queue works together locally on your device.
          </p>
        </motion.div>

        <div className="flex flex-col gap-[3px]">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-[3px]">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const radiusClass =
                idx === 0
                  ? 'rounded-t-[26px] rounded-b-[6px] lg:rounded-tl-[26px] lg:rounded-tr-[6px] lg:rounded-b-[6px]'
                  : idx === pillars.length - 1
                  ? 'rounded-[6px] lg:rounded-tr-[26px] lg:rounded-tl-[6px] lg:rounded-b-[6px]'
                  : 'rounded-[6px]';

              return (
                <motion.article
                  key={pillar.index}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.2, 0, 0, 1] }}
                  className={`bg-surface-low/70 backdrop-blur-md p-6 md:p-8 flex flex-col justify-between gap-6 ${radiusClass}`}
                >
                  <div>
                    <div className="flex items-center gap-2.5 mb-4">
                      <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0">
                        <Icon size={15} />
                      </span>
                      <span className="font-mono text-[11px] text-on-surface-variant">
                        {pillar.index}
                      </span>
                    </div>
                    <h3 className="font-display font-bold text-xl md:text-2xl text-on-surface mb-2.5">
                      {pillar.title}
                    </h3>
                    <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {pillar.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full bg-surface-container/80 px-3 py-1 font-mono text-[11px] text-on-surface-variant"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-[3px]">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.12, ease: [0.2, 0, 0, 1] }}
              className="lg:col-span-7 bg-surface-low/70 backdrop-blur-md p-6 md:p-8 rounded-[6px] lg:rounded-bl-[26px] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
            >
              <div className="flex items-start gap-4">
                <span className="w-9 h-9 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0 mt-0.5">
                  <ShieldCheck size={16} />
                </span>
                <div>
                  <h3 className="font-display font-semibold text-lg text-on-surface">
                    Local-first privacy
                  </h3>
                  <p className="font-sans text-sm text-on-surface-variant mt-1 leading-relaxed max-w-md">
                    Zero analytics, zero ad SDKs, and zero middleman servers. Your watchlists and downloads stay strictly on your device.
                  </p>
                </div>
              </div>
              <a
                href="https://github.com/roshancodespace/ShonenX/blob/main/docs/privacy-policy.md"
                target="_blank"
                rel="noreferrer"
                className="shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 rounded-full bg-surface-container hover:bg-surface-high px-4 py-2 font-mono text-[11px] text-on-surface transition-colors"
              >
                Privacy Policy <ArrowUpRight size={12} />
              </a>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: 0.16, ease: [0.2, 0, 0, 1] }}
              className="lg:col-span-5 bg-surface-low/70 backdrop-blur-md p-6 md:p-8 rounded-t-[6px] rounded-b-[26px] lg:rounded-bl-[6px] lg:rounded-br-[26px] flex items-start gap-4"
            >
              <span className="w-9 h-9 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0 mt-0.5">
                <Cpu size={16} />
              </span>
              <div>
                <h3 className="font-display font-semibold text-lg text-on-surface">
                  Cross-platform native
                </h3>
                <p className="font-sans text-sm text-on-surface-variant mt-1 leading-relaxed">
                  Built for Android Mobile, experimental dedicated TV mode, iOS (unsigned IPA), Windows, macOS, and Linux—complete with offline batch queues and episode alerts.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

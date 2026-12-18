"use client";
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { useTotalDownloads } from '../hooks/useTotalDownloads';
import { ShonenXIcon } from './ShonenXIcon';
import { SUPPORTED_TRACKERS } from './BrandIcons';

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const totalDownloads = useTotalDownloads();

  const formatDownloads = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  return (
    <section className="pt-10 md:pt-14 pb-12 md:pb-16">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
          className="flex flex-wrap items-center justify-between gap-4 pb-8 font-mono text-[11px] uppercase tracking-widest text-on-surface-variant"
        >
          <div className="flex items-center gap-2.5">
            <ShonenXIcon className="w-5 h-5" />
            <span>ShonenX Client</span>
          </div>
          <div className="inline-flex items-center gap-[3px]">
            <span
              className={`bg-surface-low/70 backdrop-blur-md px-3.5 py-1.5 ${
                totalDownloads !== null && totalDownloads > 0
                  ? 'rounded-l-full rounded-r-[6px]'
                  : 'rounded-full'
              }`}
            >
              GPL-3.0
            </span>
            {totalDownloads !== null && totalDownloads > 0 && (
              <span className="bg-surface-low/70 backdrop-blur-md px-3.5 py-1.5 rounded-r-full rounded-l-[6px] text-on-surface">
                {formatDownloads(totalDownloads)} Downloads
              </span>
            )}
          </div>
        </motion.div>

        <div className="pt-4 md:pt-10 pb-4">
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
            className="font-display font-bold text-[clamp(3.6rem,11vw,10rem)] leading-[0.86] tracking-[-0.045em] text-on-surface"
          >
            Read.
            <br />
            Watch. <span className="text-shonen-red">Track.</span>
          </motion.h1>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.2, 0, 0, 1] }}
            className="mt-10 md:mt-12 flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <div className="flex flex-col gap-4 max-w-md">
              <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed">
                Open-source anime &amp; manga client. Zero ads, zero telemetry.
              </p>
              <a
                href="#compatibility"
                aria-label="Supported trackers: AniList, MyAnimeList, Kitsu, Simkl, Trakt"
                className="inline-flex items-center gap-2 self-start rounded-full bg-surface-low/80 hover:bg-surface-container/90 backdrop-blur-md border border-white/[0.06] px-3.5 py-2 transition-colors group"
              >
                <span className="font-mono text-[10px] uppercase tracking-wider text-on-surface-variant pr-1">
                  Syncs with
                </span>
                <span className="flex items-center gap-2.5">
                  {SUPPORTED_TRACKERS.map(({ id, name, Icon }) => (
                    <motion.span
                      key={id}
                      title={name}
                      whileHover={shouldReduceMotion ? undefined : { y: -2, scale: 1.12 }}
                      transition={{ duration: 0.16 }}
                      className="text-on-surface-variant group-hover:text-on-surface transition-colors flex items-center"
                    >
                      <Icon size={15} />
                    </motion.span>
                  ))}
                </span>
              </a>
            </div>

            <div className="inline-flex items-center gap-[3px] self-start md:self-auto">
              <motion.a
                href="#download"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-2 rounded-l-full rounded-r-[8px] bg-shonen-red text-black px-7 py-3.5 text-sm font-semibold tracking-wide hover:bg-on-primary-container transition-colors"
              >
                Get the app
                <ArrowDown size={15} />
              </motion.a>
              <motion.a
                href="https://github.com/roshancodespace/ShonenX"
                target="_blank"
                rel="noreferrer"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: 0.15 }}
                className="inline-flex items-center gap-2 rounded-r-full rounded-l-[8px] bg-surface-low/80 backdrop-blur-md text-on-surface px-7 py-3.5 text-sm font-medium hover:bg-surface-container transition-colors"
              >
                Source
                <ArrowUpRight size={15} />
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

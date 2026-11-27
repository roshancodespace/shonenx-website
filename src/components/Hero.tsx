"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { usePlatformDetect } from '../hooks/usePlatformDetect';
import { useTotalDownloads } from '../hooks/useTotalDownloads';
import { ScreenshotPlaceholder } from './ScreenshotPlaceholder';

export function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { platform } = usePlatformDetect();
  const totalDownloads = useTotalDownloads();

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 90%", "center center"],
  });

  const imageScale = useTransform(scrollYProgress, [0, 1], [1.5, 1]);
  const imageY = useTransform(scrollYProgress, [0, 1], [-36, 0]);
  const sideOpacity = useTransform(scrollYProgress, [0.25, 0.9], [0, 1]);
  const sideY = useTransform(scrollYProgress, [0.25, 0.9], [24, 0]);

  const osLabel = platform !== 'unknown' ? platform.charAt(0).toUpperCase() + platform.slice(1) : 'Cross-Platform';

  const formatDownloads = (count: number) => {
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
    return count.toString();
  };

  return (
    <section className="pt-10 md:pt-16 pb-20 md:pb-28">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 font-mono text-[11px] uppercase tracking-widest text-on-surface-variant">
          <span>ShonenX Client</span>
          <div className="flex items-center gap-6">
            <span>GPL-3.0</span>
            {totalDownloads !== null && totalDownloads > 0 && (
              <span className="text-on-surface">{formatDownloads(totalDownloads)} Downloads</span>
            )}
          </div>
        </div>

        <div className="pt-10 md:pt-16 pb-14 md:pb-20">
          <motion.h1
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.2, 0, 0, 1] }}
            className="font-display font-bold text-[clamp(3.6rem,11.5vw,10.5rem)] leading-[0.86] tracking-[-0.045em] text-on-surface"
          >
            Read.
            <br />
            Watch. <span className="text-shonen-red">Track.</span>
          </motion.h1>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.2, 0, 0, 1] }}
            className="mt-10 md:mt-14 flex flex-col md:flex-row md:items-end justify-between gap-8"
          >
            <p className="font-sans text-base md:text-lg text-on-surface-variant leading-relaxed max-w-md">
              An uncluttered, open-source anime and manga client. Zero ads, zero telemetry, synced directly with AniList and MyAnimeList.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#download"
                className="inline-flex items-center gap-2 rounded-full bg-shonen-red text-black px-7 py-3.5 text-sm font-semibold tracking-wide hover:bg-on-primary-container transition-colors"
              >
                Get the app
                <ArrowDown size={15} />
              </a>
              <a
                href="https://github.com/roshancodespace/ShonenX"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-surface-container text-on-surface px-7 py-3.5 text-sm font-medium hover:bg-surface-high transition-colors"
              >
                Source
                <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        </div>

        <div ref={stageRef} className="pt-10 md:pt-14 overflow-x-clip">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              style={shouldReduceMotion ? undefined : { opacity: sideOpacity, y: sideY }}
              className="lg:col-span-3 flex flex-col gap-5 order-2 lg:order-1"
            >
              <div className="border-l border-outline pl-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant block mb-1">
                  Sync
                </span>
                <p className="font-sans text-sm text-on-surface">AniList GraphQL & MAL API</p>
              </div>
              <div className="border-l border-outline pl-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant block mb-1">
                  Privacy
                </span>
                <p className="font-sans text-sm text-on-surface">Local-first, zero tracking</p>
              </div>
            </motion.div>

            <div className="lg:col-span-6 flex justify-center order-1 lg:order-2 py-14 md:py-20">
              <motion.div
                style={shouldReduceMotion ? undefined : { scale: imageScale, y: imageY }}
                className="w-[270px] sm:w-[310px] lg:w-[340px] origin-center will-change-transform"
              >
                <ScreenshotPlaceholder
                  label={`ShonenX — ${osLabel}`}
                  aspectRatio="mobile"
                  imgSrc="https://res.cloudinary.com/dscoexe9l/image/upload/v1781979110/Screenshot_20260620_211126_bsnvdk.jpg"
                  className="w-full rounded-[28px] border border-outline"
                />
              </motion.div>
            </div>

            <motion.div
              style={shouldReduceMotion ? undefined : { opacity: sideOpacity, y: sideY }}
              className="lg:col-span-3 flex flex-col gap-5 order-3"
            >
              <div className="border-l border-outline pl-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant block mb-1">
                  Offline
                </span>
                <p className="font-sans text-sm text-on-surface">Download chapters & episodes</p>
              </div>
              <div className="border-l border-outline pl-4">
                <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant block mb-1">
                  Runtime
                </span>
                <p className="font-sans text-sm text-on-surface">AnymeX extension bridge</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

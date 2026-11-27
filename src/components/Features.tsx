"use client";
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const capabilities = [
  {
    index: "01",
    title: "Own your data.",
    description: "Connect MyAnimeList or AniList. Watchlists, chapters, and scores stay synced with zero lock-in.",
    tags: ["AniList GraphQL", "MAL API"],
  },
  {
    index: "02",
    title: "Zero latency.",
    description: "Fast fetching, AMOLED dark mode, and customizable reading directions built to stay out of your way.",
    tags: ["AMOLED", "Custom Reader"],
    href: "/formats",
    linkLabel: "Supported formats",
  },
  {
    index: "03",
    title: "Offline first.",
    description: "Download entire volumes or seasons directly to your device for flights and commutes.",
    tags: ["Local Storage", "Batch Queue"],
    href: "#download",
    linkLabel: "Get the app",
  },
  {
    index: "04",
    title: "Native & fast.",
    description: "No bloat, no background telemetry. Lightweight by design across desktop and mobile.",
    tags: ["GPL-3.0", "Zero Telemetry"],
  },
  {
    index: "05",
    title: "AnymeX bridge.",
    description: "Supports Aniyomi and Mangayomi extensions via the AnymeX runtime. Ships with zero pre-installed sources.",
    tags: ["Aniyomi", "Mangayomi"],
  },
];

export function Features() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="features" className="py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-3">
              Capabilities
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.03em] leading-[0.92] text-on-surface">
              Built for fans,
              <br />
              <span className="text-on-surface-variant">not ad networks.</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-on-surface-variant max-w-xs">
            Started as a personal project. Now a solo-developed, open-source alternative to bloated streaming sites.
          </p>
        </motion.div>

        <div className="flex flex-col gap-3">
          {capabilities.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: [0.2, 0, 0, 1] }}
              className="py-8 px-6 md:px-8 rounded-3xl bg-surface-low grid grid-cols-1 md:grid-cols-12 gap-6 items-start md:items-center"
            >
              <div className="md:col-span-1 font-mono text-xs text-shonen-red">
                {item.index}
              </div>
              <div className="md:col-span-5">
                <h3 className="font-display font-bold text-3xl md:text-4xl tracking-[-0.02em] text-on-surface">
                  {item.title}
                </h3>
              </div>
              <div className="md:col-span-4">
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="md:col-span-2 flex flex-wrap md:justify-end gap-2">
                {item.href ? (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 rounded-full bg-surface-container hover:bg-surface-high px-4 py-2 font-mono text-[11px] text-on-surface transition-colors"
                  >
                    {item.linkLabel} <ArrowRight size={12} />
                  </Link>
                ) : (
                  item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-surface-low px-3 py-1 font-mono text-[11px] text-on-surface-variant"
                    >
                      {tag}
                    </span>
                  ))
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

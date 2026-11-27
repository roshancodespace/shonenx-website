"use client";
import React from 'react';
import { BookOpen, Tv, Database, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export function FormatsList() {
  const formats = [
    {
      title: "Manga",
      icon: <BookOpen size={24} className="text-shonen-red" />,
      description: "Read right-to-left manga pages cleanly with customizable flow directions and extension-backed metadata.",
      tags: ["Chapters", "Volumes", "Right-to-Left", "High-res"]
    },
    {
      title: "Anime",
      icon: <Tv size={24} className="text-shonen-red" />,
      description: "Stream episodes without stutter using native players built for low-latency playback and AMOLED displays.",
      tags: ["1080p", "Sub & Dub", "Low Latency", "AMOLED"]
    },
    {
      title: "Manhwa & Webtoons",
      icon: <Database size={24} className="text-shonen-red" />,
      description: "Continuous vertical strip reading mode optimized for manhwa and webtoons.",
      tags: ["Long Strip", "Vertical Scroll", "Web Optimized"]
    }
  ];

  return (
    <section className="pt-12 pb-24 min-h-screen bg-surface">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-surface-container px-4 py-2 font-mono text-xs text-on-surface-variant hover:text-on-surface transition-colors mb-12"
        >
          <ArrowLeft size={14} /> Back
        </Link>

        <div className="mb-14">
          <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-3">
            Media
          </span>
          <h1 className="font-display font-bold text-5xl sm:text-7xl tracking-[-0.04em] leading-[0.92] text-on-surface">
            Supported
            <br />
            <span className="text-on-surface-variant">Formats.</span>
          </h1>
          <p className="font-sans text-on-surface-variant mt-5 max-w-xl leading-relaxed">
            ShonenX brings anime, manga, and webtoons together under one consistent interface.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {formats.map((fmt) => (
            <div
              key={fmt.title}
              className="rounded-[28px] bg-surface-low p-8 md:p-10 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-surface-container flex items-center justify-center mb-8">
                  {fmt.icon}
                </div>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-on-surface mb-3">
                  {fmt.title}
                </h2>
                <p className="font-sans text-on-surface-variant text-sm leading-relaxed mb-8">
                  {fmt.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {fmt.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-surface-container px-3 py-1 font-mono text-[11px] text-on-surface-variant"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

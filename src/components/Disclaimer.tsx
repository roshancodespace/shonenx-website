"use client";
import React from 'react';

export function Disclaimer() {
  const items = [
    {
      num: "01",
      title: "Service Nature",
      body: "ShonenX does not host, upload, or own any media. It is strictly a frontend client—we do not operate media servers."
    },
    {
      num: "02",
      title: "APIs & Metadata",
      body: "Covers, synopses, and schedules are fetched directly from public APIs like AniList and MyAnimeList."
    },
    {
      num: "03",
      title: "User Extensions",
      body: "Third-party extensions and sources are installed and managed solely by users at their own discretion and responsibility."
    }
  ];

  return (
    <section id="disclaimer" className="py-20 md:py-24">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 mb-6">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-2">
              Legal & DMCA
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-on-surface">
              Disclaimer
            </h2>
          </div>
          <span className="font-mono text-[11px] text-on-surface-variant">
            GNU GPL-3.0 License
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {items.map((item) => (
            <div key={item.num} className="flex flex-col gap-2">
              <span className="font-mono text-xs text-shonen-red">{item.num}</span>
              <h3 className="font-display font-semibold text-lg text-on-surface">{item.title}</h3>
              <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

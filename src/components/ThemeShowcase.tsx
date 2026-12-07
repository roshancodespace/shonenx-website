"use client";
import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { BellRing, Check, Download, Palette, Play } from 'lucide-react';

interface ThemePreset {
  id: string;
  name: string;
  author: string;
  accent: string;
  accentText: string;
  surface: string;
  card: string;
}

const presets: ThemePreset[] = [
  {
    id: 'monochrome',
    name: 'Monochrome',
    author: '@shonenx',
    accent: '#f4f4f5',
    accentText: '#08080a',
    surface: '#0a0a0d',
    card: '#141418',
  },
  {
    id: 'indigo',
    name: 'Midnight Indigo',
    author: '@roshan',
    accent: '#818cf8',
    accentText: '#07080d',
    surface: '#090b14',
    card: '#131625',
  },
  {
    id: 'crimson',
    name: 'Shonen Crimson',
    author: '@classic',
    accent: '#e5484d',
    accentText: '#09090b',
    surface: '#0d090a',
    card: '#191214',
  },
  {
    id: 'emerald',
    name: 'Matcha Slate',
    author: '@community',
    accent: '#34d399',
    accentText: '#06110d',
    surface: '#08100d',
    card: '#111d18',
  },
  {
    id: 'amber',
    name: 'Warm Amber',
    author: '@community',
    accent: '#fbbf24',
    accentText: '#110d05',
    surface: '#0f0c08',
    card: '#1b160e',
  },
];

export function ThemeShowcase() {
  const shouldReduceMotion = useReducedMotion();
  const [selected, setSelected] = useState<ThemePreset>(presets[0]);

  return (
    <section id="themes" className="py-14 md:py-20">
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
              Customization
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[0.95] text-on-surface">
              Theme{' '}
              <span className="text-on-surface-variant">Presets.</span>
            </h2>
          </div>
          <p className="font-sans text-sm text-on-surface-variant max-w-sm leading-relaxed">
            Browse and apply online pre-made themes in one tap right from{' '}
            <span className="font-mono text-xs text-on-surface">Theme &gt; Theme Presets</span>.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[3px]">
          {/* Left: Segmented Preset Picker */}
          <div className="lg:col-span-5 bg-surface-low/70 backdrop-blur-md p-6 md:p-8 rounded-t-[26px] rounded-b-[6px] lg:rounded-l-[26px] lg:rounded-r-[6px] flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <span className="w-8 h-8 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red">
                  <Palette size={15} />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-on-surface-variant">
                  Online Presets
                </span>
              </div>

              <div className="flex flex-col gap-[3px]">
                {presets.map((preset, idx) => {
                  const isActive = preset.id === selected.id;
                  const radiusClass =
                    idx === 0
                      ? 'rounded-t-2xl rounded-b-[6px]'
                      : idx === presets.length - 1
                      ? 'rounded-t-[6px] rounded-b-2xl'
                      : 'rounded-[6px]';

                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => setSelected(preset)}
                      className={`relative px-4 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${radiusClass} ${
                        isActive
                          ? 'text-on-surface'
                          : 'bg-surface-container/45 text-on-surface-variant hover:text-on-surface hover:bg-surface-container/70'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="theme-preset-active"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className={`absolute inset-0 bg-surface-high -z-10 ${radiusClass}`}
                        />
                      )}
                      <div className="flex items-center gap-3">
                        <span
                          className="w-4 h-4 rounded-full shrink-0"
                          style={{ backgroundColor: preset.accent }}
                        />
                        <span className="font-display font-semibold text-sm">
                          {preset.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] opacity-65">
                          {preset.author}
                        </span>
                        {isActive && <Check size={13} style={{ color: preset.accent }} />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <p className="font-mono text-[11px] text-on-surface-variant">
              Click any preset to preview live UI styling.
            </p>
          </div>

          {/* Right: Live Mini App Card Preview */}
          <div className="lg:col-span-7 bg-surface-low/70 backdrop-blur-md p-6 md:p-10 rounded-t-[6px] rounded-b-[26px] lg:rounded-r-[26px] lg:rounded-l-[6px] flex items-center justify-center">
            <motion.div
              animate={{ backgroundColor: selected.surface }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-md rounded-3xl p-6 flex flex-col gap-5 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full transition-colors duration-300"
                    style={{ backgroundColor: selected.accent }}
                  />
                  <span className="font-mono text-[11px] text-white/70">
                    Airing · Episode 12
                  </span>
                </div>
                <span className="font-mono text-[10px] px-2.5 py-1 rounded-full bg-white/[0.07] text-white/80">
                  {selected.name}
                </span>
              </div>

              <div>
                <h3 className="font-display font-bold text-2xl text-white tracking-tight">
                  Frieren: Beyond Journey&apos;s End
                </h3>
                <p className="font-sans text-xs text-white/60 mt-1">
                  Synced with AniList · MAL · Simkl · Trakt
                </p>
              </div>

              <motion.div
                animate={{ backgroundColor: selected.card }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl p-4 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-white/70">Progress</span>
                  <span className="font-mono font-semibold text-white">12 / 28</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    animate={{ backgroundColor: selected.accent }}
                    transition={{ duration: 0.3 }}
                    className="h-full w-[43%] rounded-full"
                  />
                </div>
              </motion.div>

              <div className="flex items-center gap-[3px]">
                <motion.span
                  animate={{
                    backgroundColor: selected.accent,
                    color: selected.accentText,
                  }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 py-2.5 px-4 rounded-l-full rounded-r-[6px] font-sans text-xs font-semibold inline-flex items-center justify-center gap-2"
                >
                  <Play size={13} fill="currentColor" /> Watch Ep 13
                </motion.span>
                <span className="py-2.5 px-3.5 rounded-[6px] bg-white/[0.08] text-white/85 inline-flex items-center justify-center">
                  <Download size={14} />
                </span>
                <span className="py-2.5 px-3.5 rounded-r-full rounded-l-[6px] bg-white/[0.08] text-white/85 inline-flex items-center justify-center">
                  <BellRing size={14} />
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";
import React, { useState, useEffect } from 'react';
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { usePlatformDetect } from '../hooks/usePlatformDetect';
import { DeviceMockup, type MockupVariant } from './DeviceMockup';

type PanelItem = {
  id: string;
  index: string;
  title: string;
  caption: string;
  imgSrc: string;
  variant?: MockupVariant;
  radiusClass: string;
  heightClass: string;
  layout: 'vertical' | 'horizontal';
  deviceClass: string;
  glowClass: string;
};

const topPanels: PanelItem[] = [
  {
    id: 'dashboard',
    index: '01',
    title: 'Unified Feed',
    caption: 'Ongoing anime, manga, and airing schedules in one clean view.',
    imgSrc: 'https://res.cloudinary.com/dscoexe9l/image/upload/v1781979110/Screenshot_20260620_211126_bsnvdk.jpg',
    variant: 'auto',
    radiusClass: 'rounded-t-[26px] rounded-b-[6px] md:rounded-tl-[26px] md:rounded-tr-[6px] md:rounded-b-[6px]',
    heightClass: 'h-[270px] md:h-[295px]',
    layout: 'vertical',
    deviceClass:
      'w-[175px] sm:w-[190px] -rotate-[9deg] translate-y-10 translate-x-4 group-hover:translate-y-7 group-hover:-rotate-[6deg]',
    glowClass: 'bg-white/[0.04] -top-10 -left-10',
  },
  {
    id: 'tracking',
    index: '02',
    title: 'Multi-Tracker Sync',
    caption: 'AniList, MAL, Kitsu, Simkl, and Trakt synced at once—with Auto-Link in Settings.',
    imgSrc: 'https://res.cloudinary.com/dscoexe9l/image/upload/v1781978996/1000232654_py5khk.jpg',
    variant: 'auto',
    radiusClass: 'rounded-[6px]',
    heightClass: 'h-[270px] md:h-[295px]',
    layout: 'vertical',
    deviceClass:
      'w-[175px] sm:w-[190px] rotate-[7deg] translate-y-9 -translate-x-2 group-hover:translate-y-6 group-hover:rotate-[4deg]',
    glowClass: 'bg-white/[0.03] top-1/3 -right-10',
  },
  {
    id: 'settings',
    index: '03',
    title: 'Theme Presets',
    caption: 'AMOLED surfaces, custom layouts, and online presets in Theme > Theme Presets.',
    imgSrc: 'https://res.cloudinary.com/dscoexe9l/image/upload/v1781979110/Screenshot_20260620_211312_qcor7h.jpg',
    variant: 'auto',
    radiusClass: 'rounded-[6px] md:rounded-tr-[26px] md:rounded-tl-[6px] md:rounded-b-[6px]',
    heightClass: 'h-[270px] md:h-[295px]',
    layout: 'vertical',
    deviceClass:
      'w-[175px] sm:w-[190px] -rotate-[8deg] translate-y-10 -translate-x-3 group-hover:translate-y-7 group-hover:-rotate-[5deg]',
    glowClass: 'bg-white/[0.04] bottom-0 -right-10',
  },
];

const bottomPanels: PanelItem[] = [
  {
    id: 'details',
    index: '04',
    title: 'Title Details',
    caption: 'Metadata, relations, airing countdowns, and episode or season subscriptions.',
    imgSrc: 'https://res.cloudinary.com/dscoexe9l/image/upload/v1781979113/Screenshot_20260620_211212_tumczi.jpg',
    variant: 'auto',
    radiusClass: 'rounded-[6px] md:rounded-bl-[26px]',
    heightClass: 'md:col-span-6 h-[230px] md:h-[245px]',
    layout: 'horizontal',
    deviceClass:
      'w-[165px] sm:w-[185px] rotate-[7deg] translate-y-8 group-hover:translate-y-5 group-hover:rotate-[4deg]',
    glowClass: 'bg-white/[0.03] -bottom-10 left-1/4',
  },
  {
    id: 'episodes',
    index: '05',
    title: 'Episodes & Chapters',
    caption: 'Aniyomi, Tachiyomi, Mihon, Kotatsu, and CloudStream—plus offline downloads.',
    imgSrc: 'https://res.cloudinary.com/dscoexe9l/image/upload/v1781979112/Screenshot_20260620_211235_iim4rh.jpg',
    variant: 'auto',
    radiusClass: 'rounded-t-[6px] rounded-b-[26px] md:rounded-bl-[6px] md:rounded-br-[26px]',
    heightClass: 'md:col-span-6 h-[230px] md:h-[245px]',
    layout: 'horizontal',
    deviceClass:
      'w-[165px] sm:w-[185px] -rotate-[7deg] translate-y-8 group-hover:translate-y-5 group-hover:-rotate-[4deg]',
    glowClass: 'bg-white/[0.04] -top-10 right-1/4',
  },
];

const allPanels = [...topPanels, ...bottomPanels];

const heroSpring = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 32,
  mass: 0.9,
};

export function TreeShowcase() {
  const { platform } = usePlatformDetect();
  const shouldReduceMotion = useReducedMotion();
  const osSuffix = platform !== 'unknown' ? ` (${platform})` : '';
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const activeView = selectedIndex !== null ? allPanels[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + allPanels.length) % allPanels.length
        );
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % allPanels.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex]);

  const step = (dir: -1 | 1) => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + dir + allPanels.length) % allPanels.length
    );
  };

  const renderPanel = (panel: PanelItem, idx: number) => {
    const isSelected = selectedIndex === idx;
    return (
      <motion.button
        key={panel.id}
        type="button"
        onClick={() => setSelectedIndex(idx)}
        aria-label={`Inspect ${panel.title}`}
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, delay: idx * 0.04, ease: [0.2, 0, 0, 1] }}
        className={`group relative bg-surface-low/70 hover:bg-surface-container/75 backdrop-blur-md overflow-hidden text-left p-5 md:p-6 flex cursor-zoom-in transition-colors outline-none focus-visible:ring-2 focus-visible:ring-shonen-red ${
          panel.layout === 'horizontal'
            ? 'flex-col sm:flex-row justify-between gap-6'
            : 'flex-col justify-between'
        } ${panel.radiusClass} ${panel.heightClass}`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute w-72 h-72 rounded-full sx-panel-glow ${panel.glowClass}`}
        />

        <div
          className={`relative z-10 flex items-start justify-between gap-3 ${
            panel.layout === 'horizontal' ? 'sm:max-w-[230px] sm:flex-col sm:justify-start' : ''
          }`}
        >
          <div className="max-w-[235px]">
            <span className="font-mono text-[11px] text-shonen-red block mb-1.5">
              {panel.index}
            </span>
            <h3 className="font-display font-bold text-xl md:text-2xl tracking-tight text-on-surface mb-1">
              {panel.title}
            </h3>
            <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
              {panel.caption}
            </p>
          </div>
          <span className="w-8 h-8 rounded-full bg-surface-container/80 text-on-surface-variant group-hover:text-on-surface group-hover:bg-surface-high flex items-center justify-center shrink-0 transition-colors">
            <ArrowUpRight size={14} />
          </span>
        </div>

        <div className="relative flex-1 flex items-end justify-center pointer-events-none">
          {!isSelected && (
            <motion.div
              layoutId={shouldReduceMotion ? undefined : `hero-mockup-${panel.id}`}
              transition={heroSpring}
            >
              <DeviceMockup
                src={panel.imgSrc}
                alt={`${panel.title}${osSuffix}`}
                title={panel.title}
                variant={panel.variant ?? 'auto'}
                className={`transition-transform duration-500 ease-[cubic-bezier(0.2,0,0,1)] ${panel.deviceClass}`}
              />
            </motion.div>
          )}
        </div>
      </motion.button>
    );
  };

  return (
    <LayoutGroup>
      <section className="py-10 md:py-12">
        <div className="max-w-[1440px] mx-auto px-5 md:px-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6"
          >
            <div>
              <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-2">
                Preview
              </span>
              <h2 className="font-display font-bold text-3xl sm:text-5xl tracking-[-0.03em] leading-[0.95] text-on-surface">
                Pure interface.{' '}
                <span className="text-on-surface-variant">Zero clutter.</span>
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-on-surface-variant">
              Click any panel · 01—05
            </span>
          </motion.div>

          <div className="flex flex-col gap-[3px]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-[3px]">
              {topPanels.map((panel, idx) => renderPanel(panel, idx))}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-[3px]">
              {bottomPanels.map((panel, idx) => renderPanel(panel, topPanels.length + idx))}
            </div>
          </div>
        </div>

        {/* Flutter Hero–style shared-element overlay */}
        <AnimatePresence>
          {activeView && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={activeView.title}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
              onClick={() => setSelectedIndex(null)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
            >
              <button
                type="button"
                autoFocus
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIndex(null);
                }}
                aria-label="Close preview"
                className="fixed top-5 right-5 z-20 w-10 h-10 rounded-full bg-surface-container/80 hover:bg-shonen-red hover:text-black text-on-surface flex items-center justify-center transition-colors cursor-pointer"
              >
                <X size={17} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                aria-label="Previous screen"
                className="hidden sm:flex fixed left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-surface-container/70 hover:bg-surface-high text-on-surface items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft size={16} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                aria-label="Next screen"
                className="hidden sm:flex fixed right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-surface-container/70 hover:bg-surface-high text-on-surface items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight size={16} />
              </button>

              <div
                onClick={(e) => e.stopPropagation()}
                className="flex flex-col items-center gap-4 max-w-[90vw]"
              >
                <motion.div
                  key={activeView.id}
                  layoutId={shouldReduceMotion ? undefined : `hero-mockup-${activeView.id}`}
                  transition={heroSpring}
                >
                  <DeviceMockup
                    src={activeView.imgSrc}
                    alt={`${activeView.title}${osSuffix}`}
                    title={activeView.title}
                    variant={activeView.variant ?? 'auto'}
                    priority
                    className="max-w-[88vw]"
                    imgClassName="max-h-[76vh] w-auto object-contain"
                  />
                </motion.div>

                <motion.p
                  key={`caption-${activeView.id}`}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2, delay: 0.08 }}
                  className="font-sans text-xs sm:text-sm text-on-surface-variant text-center"
                >
                  <span className="font-mono text-shonen-red mr-2">{activeView.index}</span>
                  <span className="text-on-surface font-medium">{activeView.title}</span>
                  {' — '}
                  {activeView.caption}
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </LayoutGroup>
  );
}

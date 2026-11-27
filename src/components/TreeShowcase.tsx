"use client";
import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ScreenshotPlaceholder } from './ScreenshotPlaceholder';
import { X } from 'lucide-react';
import { usePlatformDetect } from '../hooks/usePlatformDetect';

type ViewItem = {
  id: string;
  index: string;
  title: string;
  caption: string;
  imgSrc: string;
};

const views: ViewItem[] = [
  {
    id: 'dashboard',
    index: '01',
    title: 'Main Dashboard',
    caption: 'Unified home feed for ongoing anime and manga.',
    imgSrc: 'https://res.cloudinary.com/dscoexe9l/image/upload/v1781979110/Screenshot_20260620_211126_bsnvdk.jpg',
  },
  {
    id: 'tracking',
    index: '02',
    title: 'Tracking Sync',
    caption: 'Two-way progress sync with AniList and MyAnimeList.',
    imgSrc: 'https://res.cloudinary.com/dscoexe9l/image/upload/v1781978996/1000232654_py5khk.jpg',
  },
  {
    id: 'details',
    index: '03',
    title: 'Title Details',
    caption: 'Metadata, relations, and synopsis in one clean sheet.',
    imgSrc: 'https://res.cloudinary.com/dscoexe9l/image/upload/v1781979113/Screenshot_20260620_211212_tumczi.jpg',
  },
  {
    id: 'episodes',
    index: '04',
    title: 'Episodes & Chapters',
    caption: 'Fast source switching and chapter navigation.',
    imgSrc: 'https://res.cloudinary.com/dscoexe9l/image/upload/v1781979112/Screenshot_20260620_211235_iim4rh.jpg',
  },
  {
    id: 'settings',
    index: '05',
    title: 'Preferences',
    caption: 'AMOLED themes, reader direction, and player controls.',
    imgSrc: 'https://res.cloudinary.com/dscoexe9l/image/upload/v1781979110/Screenshot_20260620_211312_qcor7h.jpg',
  },
];

export function TreeShowcase() {
  const { platform } = usePlatformDetect();
  const shouldReduceMotion = useReducedMotion();
  const osSuffix = platform !== 'unknown' ? ` (${platform})` : '';
  const [activeView, setActiveView] = useState<ViewItem>(views[0]);
  const stripRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const { scrollYProgress } = useScroll({
    target: stripRef,
    offset: ["start end", "end start"],
  });

  const rowOneX = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const rowTwoX = useTransform(scrollYProgress, [0, 1], ["6%", "-6%"]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const outside = (e: PointerEvent) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      let pressedOutside = false;
      const onDown = (e: PointerEvent) => {
        pressedOutside = outside(e);
      };
      const onUp = (e: PointerEvent) => {
        if (pressedOutside && outside(e)) {
          dialog.close();
        }
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }
  }, []);

  const openPreview = (view: ViewItem) => {
    setActiveView(view);
    dialogRef.current?.showModal();
  };

  const rowOne = [...views, ...views];
  const rowTwo = [...views.slice(2), ...views.slice(0, 2), ...views.slice(2), ...views.slice(0, 2)];

  return (
    <section className="py-16 md:py-24 overflow-x-clip">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12 mb-6 md:mb-10 relative z-10">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-2">
              Interface
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl tracking-[-0.03em] leading-[0.92] text-on-surface">
              Built to disappear.
            </h2>
          </div>
          <p className="font-mono text-[11px] uppercase hidden tracking-widest text-on-surface-variant">
            01—05 · Click any screen
          </p>
        </motion.div>
      </div>

      <div ref={stripRef} className="w-full overflow-x-clip py-16 md:py-24">
        <div className="-rotate-[7deg] scale-110 flex flex-col gap-5 md:gap-7">
          <motion.div
            style={shouldReduceMotion ? undefined : { x: rowOneX }}
            className="flex items-center gap-4 md:gap-6 will-change-transform"
          >
            {rowOne.map((view, idx) => (
              <button
                key={`r1-${view.id}-${idx}`}
                type="button"
                onClick={() => openPreview(view)}
                aria-label={`Inspect ${view.title}`}
                className="group relative shrink-0 w-[180px] sm:w-[220px] md:w-[250px] rounded-[24px] overflow-hidden cursor-zoom-in transition-transform duration-300 hover:-translate-y-2"
              >
                <ScreenshotPlaceholder
                  label={`${view.title}${osSuffix}`}
                  aspectRatio="mobile"
                  imgSrc={view.imgSrc}
                  className="w-full rounded-[24px] border border-outline/80"
                />
              </button>
            ))}
          </motion.div>

          <motion.div
            style={shouldReduceMotion ? undefined : { x: rowTwoX }}
            className="flex items-center gap-4 md:gap-6 -ml-24 will-change-transform"
          >
            {rowTwo.map((view, idx) => (
              <button
                key={`r2-${view.id}-${idx}`}
                type="button"
                onClick={() => openPreview(view)}
                aria-label={`Inspect ${view.title}`}
                className="group relative shrink-0 w-[180px] sm:w-[220px] md:w-[250px] rounded-[24px] overflow-hidden cursor-zoom-in transition-transform duration-300 hover:-translate-y-2"
              >
                <ScreenshotPlaceholder
                  label={`${view.title}${osSuffix}`}
                  aspectRatio="mobile"
                  imgSrc={view.imgSrc}
                  className="w-full rounded-[24px] border border-outline/80"
                />
              </button>
            ))}
          </motion.div>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        {...({ closedby: 'any' } as Record<string, string>)}
        aria-labelledby="preview-dialog-title"
        className="m-auto bg-surface-low text-on-surface rounded-[28px] p-5 md:p-7 max-w-[92vw] max-h-[92vh] border border-outline outline-none"
      >
        <div className="flex items-center justify-between gap-6 mb-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-wider text-shonen-red block">
              {activeView.index}
            </span>
            <h1 id="preview-dialog-title" className="font-display font-semibold text-base text-on-surface">
              {activeView.title}
            </h1>
          </div>
          <button
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
            aria-label="Close preview"
            className="w-8 h-8 rounded-full bg-surface-container hover:bg-surface-high text-on-surface flex items-center justify-center transition-colors"
          >
            <X size={16} />
          </button>
        </div>
        <div className="flex items-center justify-center">
          <ScreenshotPlaceholder
            label={`${activeView.title}${osSuffix}`}
            aspectRatio="mobile"
            imgSrc={activeView.imgSrc}
            className="w-[270px] sm:w-[320px] rounded-2xl"
          />
        </div>
      </dialog>
    </section>
  );
}

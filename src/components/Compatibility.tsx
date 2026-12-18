"use client";
import React, { useState } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { SUPPORTED_TRACKERS, EXTENSION_ENGINES } from './BrandIcons';

const ease = [0.2, 0, 0, 1] as const;

export function Compatibility() {
  const shouldReduceMotion = useReducedMotion();
  const [group, setGroup] = useState<'trackers' | 'engines'>('trackers');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const list = group === 'trackers' ? SUPPORTED_TRACKERS : EXTENSION_ENGINES;
  const activeItem = list.find((i) => i.id === hoveredId);

  return (
    <section id="compatibility" className="py-10 md:py-14">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <div className="border-y border-white/[0.08] py-7 sm:py-8 md:py-10 flex flex-col gap-5 sm:gap-6">
          {/* Header bar */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5">
            <div className="inline-flex items-center gap-5 font-mono text-[11px] uppercase tracking-[0.16em]">
              {(
                [
                  { id: 'trackers', label: 'Trackers', count: '05' },
                  { id: 'engines', label: 'Engines', count: '05' },
                ] as const
              ).map((tab) => {
                const isSelected = group === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setGroup(tab.id);
                      setHoveredId(null);
                    }}
                    className={`relative pb-1 cursor-pointer transition-colors ${
                      isSelected
                        ? 'text-white'
                        : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    {tab.label}{' '}
                    <span className="opacity-50">{tab.count}</span>
                    {isSelected && (
                      <motion.span
                        layoutId={shouldReduceMotion ? undefined : 'editorial-tab-line'}
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute bottom-0 inset-x-0 h-px bg-white"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex min-h-4 items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={activeItem?.id ?? group}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -3 }}
                    transition={{ duration: 0.15, ease }}
                    className="font-mono text-[11px] text-on-surface-variant"
                  >
                    {activeItem
                      ? `${activeItem.syncType} · ${activeItem.media}`
                      : group === 'trackers'
                      ? 'Auto-link · Multi-link'
                      : 'BYOE · Zero pre-installed sources'}
                  </motion.span>
                </AnimatePresence>
              </div>

              {group === 'engines' && (
                <a
                  href="https://github.com/roshancodespace/shonenx_extension_runtime"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="ShonenX Extension Runtime on GitHub"
                  className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] text-on-surface-variant hover:text-white transition-colors"
                >
                  <span className="sm:hidden uppercase tracking-wider">Runtime</span>
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={group}
              onMouseLeave={() => setHoveredId(null)}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease }}
            >
              {/* Mobile (< sm): clean editorial hairline list with inline spec */}
              <div className="sm:hidden flex flex-col divide-y divide-white/[0.06]">
                {list.map((item) => {
                  const Icon = item.Icon;
                  const isActive = hoveredId === item.id;
                  const isDimmed = hoveredId !== null && !isActive;

                  return (
                    <button
                      key={`m-${item.id}`}
                      type="button"
                      onClick={() => setHoveredId(isActive ? null : item.id)}
                      className={`py-3.5 flex items-center justify-between gap-3 text-left outline-none transition-opacity duration-200 ${
                        isDimmed ? 'opacity-35' : 'opacity-100'
                      }`}
                    >
                      <span
                        className={`inline-flex items-center gap-3 min-w-0 transition-colors ${
                          isActive ? 'text-white' : 'text-on-surface'
                        }`}
                      >
                        <Icon size={20} className="shrink-0" />
                        <span className="font-display font-bold text-xl tracking-[-0.025em] truncate">
                          {item.name}
                        </span>
                      </span>
                      <span className="font-mono text-[10px] text-on-surface-variant shrink-0">
                        {item.syncType}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Tablet & Desktop (sm+): inline editorial wordmarks separated by slashes */}
              <div className="hidden sm:flex flex-wrap items-center gap-x-4 md:gap-x-5 gap-y-3.5">
                {list.map((item, idx) => {
                  const Icon = item.Icon;
                  const isActive = hoveredId === item.id;
                  const isDimmed = hoveredId !== null && !isActive;

                  return (
                    <React.Fragment key={`d-${item.id}`}>
                      <button
                        type="button"
                        onMouseEnter={() => setHoveredId(item.id)}
                        onFocus={() => setHoveredId(item.id)}
                        onBlur={() => setHoveredId(null)}
                        className={`inline-flex items-center gap-2.5 md:gap-3 cursor-default outline-none transition-all duration-200 ${
                          isDimmed
                            ? 'opacity-20 text-on-surface-variant'
                            : isActive
                            ? 'opacity-100 text-white'
                            : 'opacity-85 text-on-surface'
                        }`}
                      >
                        <motion.span
                          animate={
                            shouldReduceMotion
                              ? undefined
                              : { y: isActive ? -2 : 0, scale: isActive ? 1.08 : 1 }
                          }
                          transition={{ duration: 0.18, ease }}
                          className="shrink-0 flex items-center"
                        >
                          <Icon size={26} />
                        </motion.span>
                        <span className="font-display font-bold text-2xl md:text-[2.5rem] tracking-[-0.035em] leading-none">
                          {item.name}
                        </span>
                      </button>
                      {idx < list.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="font-display text-2xl md:text-3xl text-white/15 select-none leading-none"
                        >
                          /
                        </span>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

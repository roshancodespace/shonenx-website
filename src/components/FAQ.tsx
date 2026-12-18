"use client";
import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    index: "01",
    question: "What exactly is ShonenX?",
    answer: "An open-source client for tracking, reading, and watching anime and manga. Connects multiple trackers with Auto-Link and ships with zero content out of the box.",
  },
  {
    index: "02",
    question: "How does the extension runtime work?",
    answer: "Powered by shonenx_extension_runtime. The app ships empty—users install and manage third-party extensions at their own discretion.",
  },
  {
    index: "03",
    question: "Can I fork or modify the source code?",
    answer: "Yes. Licensed under GNU GPL-3.0—inspect, fork, and build it freely under the license terms.",
  },
  {
    index: "04",
    question: "Is there any telemetry or tracking?",
    answer: "Zero analytics, personal data collection, or ads. Sync stays strictly between your device and your connected trackers.",
  },
];

export function FAQ() {
  const shouldReduceMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-heading" className="py-14 md:py-20">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.4, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-4"
          >
            <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-3">
              FAQ
            </span>
            <h2 id="faq-heading" className="font-display font-bold text-4xl sm:text-5xl tracking-[-0.03em] leading-[0.95] text-on-surface mb-4">
              Common questions.
            </h2>
            <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
              Straight answers on how ShonenX works, extensions, and privacy.
            </p>
          </motion.div>

          <div className="lg:col-span-8 flex flex-col gap-[3px]">
            {faqs.map((faq, index) => {
              const isOpen = openIndex === index;
              const radiusClass =
                index === 0
                  ? 'rounded-t-[26px] rounded-b-[6px]'
                  : index === faqs.length - 1
                  ? 'rounded-t-[6px] rounded-b-[26px]'
                  : 'rounded-[6px]';

              return (
                <motion.div
                  key={faq.index}
                  layout={!shouldReduceMotion}
                  transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                  className={`backdrop-blur-md transition-colors px-6 ${radiusClass} ${
                    isOpen ? 'bg-surface-container/75' : 'bg-surface-low/70 hover:bg-surface-container/50'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="w-full flex items-center justify-between gap-4 py-6 cursor-pointer select-none text-left group"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-on-surface-variant">{faq.index}</span>
                      <span className="font-display font-semibold text-lg md:text-xl tracking-tight text-on-surface group-hover:text-shonen-red transition-colors">
                        {faq.question}
                      </span>
                    </div>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                      className={`shrink-0 ${isOpen ? 'text-shonen-red' : 'text-on-surface-variant'}`}
                    >
                      <ChevronDown size={17} aria-hidden="true" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-8 pr-6 font-sans text-sm text-on-surface-variant leading-relaxed max-w-2xl">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

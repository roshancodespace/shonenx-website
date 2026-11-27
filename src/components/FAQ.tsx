"use client";
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    index: "01",
    question: "What exactly is ShonenX?",
    answer: "ShonenX is a minimalist, open-source client for tracking, reading, and watching anime and manga. It acts as a unified dashboard synced with AniList and MyAnimeList, and ships with no content or sources out of the box."
  },
  {
    index: "02",
    question: "How does the Extension Runtime Bridge work?",
    answer: "ShonenX uses the AnymeX Extension Runtime Bridge to support third-party extensions (such as Aniyomi or Mangayomi). The app itself is an empty shell—users manually install and manage extensions at their own discretion."
  },
  {
    index: "03",
    question: "Can I fork or modify the source code?",
    answer: "Yes. ShonenX is licensed under GNU GPL-3.0. You are free to inspect, fork, and compile the code yourself, provided you follow the repository's licensing terms."
  },
  {
    index: "04",
    question: "Is there any telemetry or tracking?",
    answer: "Zero. We do not collect usage analytics, personal data, or serve ads. Your synced progress stays strictly between your device and the tracking platforms you connect."
  }
];

export function FAQ() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section aria-labelledby="faq-heading" className="py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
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

          <div className="lg:col-span-8 flex flex-col gap-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.index}
                open={index === 0}
                className="m3-accordion group rounded-2xl bg-surface-low open:bg-surface-container transition-colors px-6"
              >
                <summary className="flex items-center justify-between gap-4 py-6 cursor-pointer select-none text-left">
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-on-surface-variant">{faq.index}</span>
                    <span className="font-display font-semibold text-lg md:text-xl tracking-tight text-on-surface group-hover:text-shonen-red transition-colors">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    size={17}
                    aria-hidden="true"
                    className="shrink-0 text-on-surface-variant transition-transform duration-200 group-open:rotate-180 group-open:text-shonen-red"
                  />
                </summary>
                <div className="pb-6 pl-8 pr-6 font-sans text-sm text-on-surface-variant leading-relaxed max-w-2xl">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

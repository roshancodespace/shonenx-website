"use client";
import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Cpu, ShieldCheck } from 'lucide-react';

const platforms = ['Android', 'TV', 'iOS', 'Windows', 'macOS', 'Linux'];

export function Ecosystem() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="ecosystem" className="py-10 md:py-14">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-[3px]">
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-7 bg-surface-low/70 backdrop-blur-md p-6 md:p-8 rounded-t-[26px] rounded-b-[6px] lg:rounded-l-[26px] lg:rounded-r-[6px] flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <span className="w-9 h-9 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0 mt-0.5">
                <ShieldCheck size={16} />
              </span>
              <div>
                <h3 className="font-display font-semibold text-lg text-on-surface">
                  Local-first privacy
                </h3>
                <p className="font-sans text-sm text-on-surface-variant mt-1 leading-relaxed max-w-md">
                  Zero analytics, ad SDKs, or middleman servers. Everything stays on your device.
                </p>
              </div>
            </div>
            <a
              href="https://github.com/roshancodespace/ShonenX/blob/main/docs/privacy-policy.md"
              target="_blank"
              rel="noreferrer"
              className="shrink-0 self-start sm:self-center inline-flex items-center gap-1.5 rounded-full bg-surface-container hover:bg-surface-high px-4 py-2 font-mono text-[11px] text-on-surface transition-colors"
            >
              Privacy Policy <ArrowUpRight size={12} />
            </a>
          </motion.div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.06, ease: [0.2, 0, 0, 1] }}
            className="lg:col-span-5 bg-surface-low/70 backdrop-blur-md p-6 md:p-8 rounded-t-[6px] rounded-b-[26px] lg:rounded-r-[26px] lg:rounded-l-[6px] flex items-start gap-4"
          >
            <span className="w-9 h-9 rounded-xl bg-surface-container/90 flex items-center justify-center text-shonen-red shrink-0 mt-0.5">
              <Cpu size={16} />
            </span>
            <div>
              <h3 className="font-display font-semibold text-lg text-on-surface">
                Cross-platform native
              </h3>
              <div className="flex flex-wrap gap-1.5 mt-2">
                {platforms.map((os) => (
                  <span
                    key={os}
                    className="rounded-full bg-surface-container/80 px-2.5 py-0.5 font-mono text-[10px] text-on-surface-variant"
                  >
                    {os}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

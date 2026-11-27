"use client";
import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Menu, X, Bell } from 'lucide-react';
import Link from 'next/link';
import { ShonenXIcon } from './ShonenXIcon';
import { useRemoteConfig } from '../hooks/useRemoteConfig';
import { openAnnouncements } from '../lib/events';

export function Header() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const config = useRemoteConfig();
  const hasAnnouncements = Boolean(config?.announcements?.website?.filter(a => a.enabled).length);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() || 0;
    if (latest > previous && latest > 120) {
      setHidden(true);
      setIsMobileMenuOpen(false);
    } else {
      setHidden(false);
    }
  });

  return (
    <>
      <motion.header
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: "-100%", opacity: 0 }
        }}
        initial="visible"
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.28, ease: [0.2, 0, 0, 1] }}
        className="fixed top-0 left-0 right-0 z-50 bg-surface focus-within:!translate-y-0 focus-within:!opacity-100"
      >
        <div className="max-w-[1440px] mx-auto px-5 md:px-12 h-16 flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="flex items-center gap-2.5"
          >
            <ShonenXIcon className="w-6 h-6" />
            <span className="font-display font-bold text-base tracking-tight text-on-surface">
              Shonen<span className="text-shonen-red">X</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-wider text-on-surface-variant">
            <a href="/#features" className="hover:text-on-surface transition-colors">
              Features
            </a>
            <Link href="/formats" className="hover:text-on-surface transition-colors">
              Formats
            </Link>
            <Link href="/changelogs" className="hover:text-on-surface transition-colors">
              Changelogs
            </Link>
            <a
              href="https://github.com/roshancodespace/ShonenX"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-on-surface transition-colors"
            >
              GitHub <ArrowUpRight size={12} />
            </a>
          </nav>

          <div className="flex items-center gap-2">
            {hasAnnouncements && (
              <button
                type="button"
                onClick={openAnnouncements}
                className="relative flex items-center justify-center w-9 h-9 rounded-full bg-surface-container text-on-surface hover:bg-surface-high transition-colors"
                aria-label="View announcements"
              >
                <Bell size={15} />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-shonen-red rounded-full" />
              </button>
            )}

            <a
              href="/#download"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex items-center rounded-full bg-on-surface text-surface px-5 py-2 text-xs font-semibold tracking-wide hover:bg-shonen-red hover:text-black transition-colors"
            >
              Download
            </a>

            <button
              type="button"
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-full bg-surface-container text-on-surface"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
            className="fixed inset-0 z-40 bg-surface pt-24 px-6 md:hidden flex flex-col gap-1 overflow-y-auto"
          >
            <a
              href="/#features"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-4 font-display text-2xl font-semibold text-on-surface"
            >
              Features
            </a>
            <Link
              href="/formats"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-4 font-display text-2xl font-semibold text-on-surface"
            >
              Formats
            </Link>
            <Link
              href="/changelogs"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-4 font-display text-2xl font-semibold text-on-surface"
            >
              Changelogs
            </Link>
            <a
              href="/#disclaimer"
              onClick={() => setIsMobileMenuOpen(false)}
              className="py-4 font-display text-2xl font-semibold text-on-surface"
            >
              Legal
            </a>
            <div className="flex gap-3 mt-6">
              <a
                href="https://discord.gg/uJyXZYSmH4"
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 py-3 rounded-full bg-surface-container text-center text-xs font-mono uppercase text-on-surface"
              >
                Discord
              </a>
              <a
                href="https://github.com/roshancodespace/ShonenX"
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 py-3 rounded-full bg-surface-container text-center text-xs font-mono uppercase text-on-surface"
              >
                GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

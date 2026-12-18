"use client";
import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Bell, History, Layers, Menu, Sparkles, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRemoteConfig } from '../hooks/useRemoteConfig';
import { openAnnouncements } from '../lib/events';

const navItems = [
  { key: 'features', label: 'Features', href: '/#features', icon: Sparkles, external: false, isLink: false },
  { key: 'formats', label: 'Formats', href: '/formats', icon: Layers, external: false, isLink: true },
  { key: 'changelogs', label: 'Changelogs', href: '/changelogs', icon: History, external: false, isLink: true },
  { key: 'github', label: 'GitHub', href: 'https://github.com/roshancodespace/ShonenX', icon: ArrowUpRight, external: true, isLink: false },
];

export function Header() {
  const { scrollY } = useScroll();
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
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

  const activeRouteKey =
    pathname === '/formats' ? 'formats' : pathname === '/changelogs' ? 'changelogs' : null;
  const activePillKey = hoveredNav ?? activeRouteKey;

  return (
    <>
      {/* Progressive layered fading blur kept outside the opacity-animated header to prevent snap-in */}
      <motion.div
        aria-hidden="true"
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        initial="visible"
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none fixed inset-x-0 top-0 h-28 z-[45] will-change-transform"
      >
        <div className="sx-blur-layer sx-blur-1" />
        <div className="sx-blur-layer sx-blur-2" />
        <div className="sx-blur-layer sx-blur-3" />
        <div className="sx-blur-layer sx-blur-4" />
        <div className="sx-blur-layer sx-blur-5" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(6,6,8,0.58) 0%, rgba(6,6,8,0.22) 48%, transparent 100%)',
          }}
        />
      </motion.div>

      <motion.header
        variants={{
          visible: { y: 0, opacity: 1 },
          hidden: { y: "-100%", opacity: 0 }
        }}
        initial="visible"
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 focus-within:!translate-y-0 focus-within:!opacity-100"
      >
        <div className="relative z-10 max-w-[1440px] mx-auto px-5 md:px-12 h-16 flex items-center justify-between">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-display font-bold text-base tracking-tight text-on-surface"
          >
            Shonen<span className="text-shonen-red">X</span>
          </Link>

          <nav
            aria-label="Primary"
            onMouseLeave={() => setHoveredNav(null)}
            className="hidden md:flex items-center gap-0.5 rounded-full bg-surface-low/80 backdrop-blur-md p-1 font-sans text-xs font-medium"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isPillActive = activePillKey === item.key;
              const content = (
                <>
                  {isPillActive && (
                    <motion.span
                      layoutId="nav-pill-morph"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      className="absolute inset-0 rounded-full bg-surface-high -z-10"
                    />
                  )}
                  <Icon
                    size={13}
                    className={isPillActive ? 'text-shonen-red transition-colors' : 'text-on-surface-variant transition-colors'}
                  />
                  <span>{item.label}</span>
                </>
              );

              const sharedClass = `relative z-10 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition-colors ${
                isPillActive ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface'
              }`;

              if (item.external) {
                return (
                  <a
                    key={item.key}
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => setHoveredNav(item.key)}
                    className={sharedClass}
                  >
                    {content}
                  </a>
                );
              }

              if (item.isLink) {
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    onMouseEnter={() => setHoveredNav(item.key)}
                    className={sharedClass}
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <a
                  key={item.key}
                  href={item.href}
                  onMouseEnter={() => setHoveredNav(item.key)}
                  className={sharedClass}
                >
                  {content}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-[3px]">
            {hasAnnouncements && (
              <button
                type="button"
                onClick={openAnnouncements}
                className="relative flex items-center justify-center w-9 h-9 rounded-l-full rounded-r-[6px] bg-surface-low/80 text-on-surface hover:bg-surface-container transition-colors cursor-pointer"
                aria-label="View announcements"
              >
                <Bell size={15} />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-shonen-red rounded-full" />
              </button>
            )}

            <a
              href="/#download"
              onClick={() => setIsMobileMenuOpen(false)}
              className={`inline-flex items-center bg-on-surface text-surface px-5 py-2 font-sans text-xs font-semibold tracking-wide hover:bg-shonen-red hover:text-black transition-colors ${
                hasAnnouncements
                  ? 'rounded-r-full rounded-l-[6px] md:rounded-r-full'
                  : 'rounded-l-full rounded-r-[6px] md:rounded-full'
              }`}
            >
              Download
            </a>

            <button
              type="button"
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-r-full rounded-l-[6px] bg-surface-low/80 text-on-surface cursor-pointer"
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
            className="fixed inset-0 z-40 bg-surface/95 backdrop-blur-xl pt-24 px-5 md:hidden flex flex-col gap-6 overflow-y-auto"
          >
            <div className="flex flex-col gap-[3px]">
              <a
                href="/#features"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-4 rounded-t-[26px] rounded-b-[6px] bg-surface-low/80 font-display text-2xl font-semibold text-on-surface flex items-center justify-between"
              >
                <span>Features</span>
                <Sparkles size={18} className="text-shonen-red" />
              </a>
              <Link
                href="/formats"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-4 rounded-[6px] bg-surface-low/80 font-display text-2xl font-semibold text-on-surface flex items-center justify-between"
              >
                <span>Formats</span>
                <Layers size={18} className="text-shonen-red" />
              </Link>
              <Link
                href="/changelogs"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-4 rounded-[6px] bg-surface-low/80 font-display text-2xl font-semibold text-on-surface flex items-center justify-between"
              >
                <span>Changelogs</span>
                <History size={18} className="text-shonen-red" />
              </Link>
              <a
                href="/#disclaimer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="px-6 py-4 rounded-t-[6px] rounded-b-[26px] bg-surface-low/80 font-display text-2xl font-semibold text-on-surface"
              >
                Legal
              </a>
            </div>

            <div className="flex gap-[3px]">
              <a
                href="https://discord.gg/uJyXZYSmH4"
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 py-3.5 rounded-l-full rounded-r-[6px] bg-surface-low/80 text-center text-xs font-sans font-medium text-on-surface"
              >
                Discord
              </a>
              <a
                href="https://github.com/roshancodespace/ShonenX"
                target="_blank"
                rel="noreferrer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex-1 py-3.5 rounded-r-full rounded-l-[6px] bg-surface-low/80 text-center text-xs font-sans font-medium text-on-surface"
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

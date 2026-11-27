"use client";
import React, { useState, useEffect } from 'react';
import { useRemoteConfig } from '../hooks/useRemoteConfig';
import { AlertTriangle, Info, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { OPEN_ANNOUNCEMENTS, CLOSE_ANNOUNCEMENTS } from '../lib/events';

export function Announcements() {
  const config = useRemoteConfig();
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(true);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    const handleClose = () => setIsOpen(false);

    window.addEventListener(OPEN_ANNOUNCEMENTS, handleOpen);
    window.addEventListener(CLOSE_ANNOUNCEMENTS, handleClose);

    return () => {
      window.removeEventListener(OPEN_ANNOUNCEMENTS, handleOpen);
      window.removeEventListener(CLOSE_ANNOUNCEMENTS, handleClose);
    };
  }, []);

  if (!config) return null;

  const websiteAnnouncements = config.announcements?.website?.filter(a => a.enabled) || [];

  if (websiteAnnouncements.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-4 md:right-8 z-50 flex flex-col gap-2.5 max-w-[calc(100vw-2rem)] md:max-w-[380px] w-full pointer-events-none">
      <AnimatePresence>
        {isOpen && websiteAnnouncements.map((announcement) => {
          const isWarning = announcement.type === 'warning';
          return (
            <motion.div
              key={announcement.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 360, damping: 30 }}
              className="pointer-events-auto rounded-3xl bg-surface-high p-3.5 pr-4 flex items-start gap-3.5 border border-outline"
            >
              <div
                className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center ${isWarning
                    ? 'bg-primary-container text-shonen-red'
                    : 'bg-surface-container text-on-surface'
                  }`}
              >
                {isWarning ? <AlertTriangle size={16} /> : <Info size={16} />}
              </div>

              <div className="flex flex-col gap-0.5 flex-1 min-w-0 py-0.5">
                <h4 className="font-display font-semibold text-sm text-on-surface leading-snug">
                  {announcement.title}
                </h4>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed">
                  {announcement.message}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                aria-label="Dismiss announcement"
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

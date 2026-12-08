"use client";
import React, { useState, useEffect } from 'react';
import { Heart, ShieldAlert, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

const STORAGE_KEY = 'shonenx_ads_consent';
const AD_SCRIPT_ID = 'shonenx-ad-script';
const AD_SCRIPT_SRC = '//d7oc8z3lu6svo.cloudfront.net/?lzcod=1737853';

function injectAdScript() {
  if (typeof document === 'undefined' || document.getElementById(AD_SCRIPT_ID)) {
    return;
  }
  const script = document.createElement('script');
  script.id = AD_SCRIPT_ID;
  script.setAttribute('data-cfasync', 'false');
  script.src = AD_SCRIPT_SRC;
  script.async = true;
  document.body.appendChild(script);
}

export function AdSupportPrompt() {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'accepted') {
        injectAdScript();
      } else if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleAccept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'accepted');
    } catch {
      // Ignore storage errors in restricted environments
    }
    injectAdScript();
    setVisible(false);
  };

  const handleDecline = () => {
    try {
      localStorage.setItem(STORAGE_KEY, 'declined');
    } catch {
      // Ignore storage errors in restricted environments
    }
    setVisible(false);
  };

  return (
    <div className="fixed bottom-5 left-4 md:left-8 z-50 max-w-[calc(100vw-2rem)] md:max-w-[380px] w-full pointer-events-none">
      <AnimatePresence>
        {visible && (
          <motion.aside
            aria-label="Support ShonenX"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: 12, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 360, damping: 30 }}
            className="pointer-events-auto rounded-3xl bg-surface-high p-4 border border-outline flex flex-col gap-3"
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center bg-primary-container text-shonen-red">
                <Heart size={16} />
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-display font-semibold text-sm text-on-surface leading-snug">
                  Sorry for asking—support ShonenX?
                </h3>
                <p className="font-sans text-xs text-on-surface-variant leading-relaxed mt-1">
                  ShonenX is solo-developed and free forever, so we have to cover hosting and build costs. Enabling website ads helps keep it going, though they can be annoying.
                </p>
              </div>

              <button
                type="button"
                onClick={handleDecline}
                className="w-7 h-7 rounded-full shrink-0 flex items-center justify-center text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                aria-label="Close"
              >
                <X size={14} />
              </button>
            </div>

            <div className="rounded-2xl bg-surface-container px-3 py-2 flex items-start gap-2">
              <ShieldAlert size={14} className="text-shonen-red shrink-0 mt-0.5" />
              <p className="font-sans text-[11px] text-on-surface-variant leading-snug">
                <span className="text-on-surface font-medium">Safety tip:</span> Never download files from ad popups or random redirects. Official ShonenX releases only come from GitHub.
              </p>
            </div>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={handleDecline}
                className="rounded-full bg-surface-container hover:bg-surface-highest text-on-surface-variant hover:text-on-surface px-4 py-2 text-xs font-medium transition-colors"
              >
                No thanks
              </button>
              <button
                type="button"
                onClick={handleAccept}
                className="rounded-full bg-shonen-red hover:bg-on-primary-container text-black px-4 py-2 text-xs font-semibold transition-colors"
              >
                Support with Ads
              </button>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </div>
  );
}

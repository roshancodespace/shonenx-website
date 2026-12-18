"use client";
import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const ease = [0.2, 0, 0, 1] as const;

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
}

interface SpotlightTileProps {
  id?: string;
  className?: string;
  delay?: number;
  children: React.ReactNode;
}

export function SpotlightTile({
  id,
  className = '',
  delay = 0,
  children,
}: SpotlightTileProps) {
  const ref = useRef<HTMLElement | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || shouldReduceMotion) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    el.style.setProperty('--spotlight-opacity', '1');
  };

  const handlePointerLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty('--spotlight-opacity', '0');
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el || shouldReduceMotion) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const size = Math.max(rect.width, rect.height) * 1.45;
    const rippleId = nextId.current++;

    setRipples((prev) => [...prev.slice(-2), { id: rippleId, x, y, size }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== rippleId));
    }, 760);
  };

  return (
    <motion.article
      ref={ref}
      id={id}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.35, delay, ease }}
      className={`sx-spotlight-tile ${className}`}
    >
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="sx-ripple-ring"
          style={{
            left: r.x,
            top: r.y,
            width: r.size,
            height: r.size,
          }}
        />
      ))}
      {children}
    </motion.article>
  );
}

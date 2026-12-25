"use client";
import React, { useEffect, useRef, useState } from 'react';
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
  const rectRef = useRef<DOMRect | null>(null);
  const rafRef = useRef<number | null>(null);
  const pointRef = useRef<{ x: number; y: number } | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || shouldReduceMotion) return;
    const el = ref.current;
    if (!el) return;
    rectRef.current = el.getBoundingClientRect();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || shouldReduceMotion) return;
    const el = ref.current;
    if (!el) return;
    if (!rectRef.current) {
      rectRef.current = el.getBoundingClientRect();
    }
    pointRef.current = {
      x: e.clientX - rectRef.current.left,
      y: e.clientY - rectRef.current.top,
    };
    if (rafRef.current !== null) return;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = null;
      const point = pointRef.current;
      const node = ref.current;
      if (!point || !node) return;
      node.style.setProperty('--mx', `${point.x}px`);
      node.style.setProperty('--my', `${point.y}px`);
      node.style.setProperty('--spotlight-opacity', '1');
    });
  };

  const handlePointerLeave = () => {
    rectRef.current = null;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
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
      onPointerEnter={handlePointerEnter}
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

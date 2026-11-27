"use client";
import React, { useState } from 'react';
import { usePlatformDetect } from '../hooks/usePlatformDetect';

interface ScreenshotPlaceholderProps {
  label: string;
  className?: string;
  aspectRatio?: 'video' | 'portrait' | 'square' | 'ultrawide' | 'mobile' | 'auto';
  imgSrc?: string;
}

export function ScreenshotPlaceholder({ label, className = '', aspectRatio = 'auto', imgSrc }: ScreenshotPlaceholderProps) {
  const { isMobile } = usePlatformDetect();
  const [imageError, setImageError] = useState(false);
  const effectiveRatio = aspectRatio === 'auto' ? (isMobile ? 'mobile' : 'video') : aspectRatio;

  const aspectClasses: Record<string, string> = {
    video: 'aspect-video',
    portrait: 'aspect-[3/4]',
    square: 'aspect-square',
    ultrawide: 'aspect-[21/9]',
    mobile: 'aspect-[9/19]'
  };

  if (imgSrc && !imageError) {
    return (
      <div className={`relative bg-surface-container overflow-hidden ${className}`}>
        <img
          src={imgSrc}
          alt={label}
          onError={() => setImageError(true)}
          className="w-full h-auto block"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div className={`relative bg-surface-container rounded-2xl overflow-hidden flex items-center justify-center p-6 text-center ${aspectClasses[effectiveRatio]} ${className}`}>
      <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">
        {label}
      </span>
    </div>
  );
}

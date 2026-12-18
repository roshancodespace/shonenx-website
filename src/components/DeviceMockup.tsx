"use client";
import React, { useState } from 'react';

export type MockupVariant = 'auto' | 'mobile' | 'desktop';

interface DeviceMockupProps {
  src: string;
  alt: string;
  variant?: MockupVariant;
  title?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
}

export function DeviceMockup({
  src,
  alt,
  variant = 'auto',
  title,
  className = '',
  imgClassName = '',
  priority = false,
}: DeviceMockupProps) {
  const [detected, setDetected] = useState<'mobile' | 'desktop' | null>(null);
  const [hasError, setHasError] = useState(false);

  const resolvedVariant: 'mobile' | 'desktop' =
    variant === 'auto' ? (detected ?? 'mobile') : variant;

  const handleLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    if (variant !== 'auto') return;
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth && naturalHeight) {
      setDetected(naturalWidth > naturalHeight ? 'desktop' : 'mobile');
    }
  };

  if (resolvedVariant === 'desktop') {
    return (
      <div
        className={`rounded-2xl bg-[#0b0b0e] shadow-[0_24px_60px_rgba(0,0,0,0.85)] overflow-hidden ${className}`}
      >
        <div className="h-7 px-3 flex items-center justify-between bg-[#111115]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-white/20" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
            <span className="w-2 h-2 rounded-full bg-white/15" />
          </div>
          {title && (
            <span className="font-mono text-[10px] text-on-surface-variant/70 truncate max-w-[60%]">
              {title}
            </span>
          )}
          <div className="w-8" />
        </div>

        <div className="bg-surface">
          {hasError ? (
            <div className="aspect-video flex items-center justify-center p-6 text-center">
              <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">
                {alt}
              </span>
            </div>
          ) : (
            <img
              src={src}
              alt={alt}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              fetchPriority={priority ? 'high' : 'auto'}
              onLoad={handleLoad}
              onError={() => setHasError(true)}
              referrerPolicy="no-referrer"
              className={`block w-full h-auto object-cover ${imgClassName}`}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`rounded-[34px] bg-[#050507] p-1.5 shadow-[0_24px_60px_rgba(0,0,0,0.85)] ${className}`}
    >
      <div className="rounded-[28px] overflow-hidden bg-surface">
        {hasError ? (
          <div className="aspect-[9/19] flex items-center justify-center p-6 text-center">
            <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider">
              {alt}
            </span>
          </div>
        ) : (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
            onLoad={handleLoad}
            onError={() => setHasError(true)}
            referrerPolicy="no-referrer"
            className={`block w-full h-auto object-cover ${imgClassName}`}
          />
        )}
      </div>
    </div>
  );
}

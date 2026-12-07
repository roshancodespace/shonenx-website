"use client";
import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ChevronDown, Download, Loader2 } from 'lucide-react';
import { fetchWithCache } from '../lib/fetchWithCache';
import Link from 'next/link';

interface ReleaseAsset {
  name: string;
  browser_download_url: string;
  download_count: number;
  size: number;
}

interface Release {
  id: number;
  name: string;
  tag_name: string;
  prerelease: boolean;
  published_at: string;
  body: string;
  assets: ReleaseAsset[];
}

type FilterChannel = 'all' | 'stable' | 'prerelease';

export function Changelogs() {
  const shouldReduceMotion = useReducedMotion();
  const [releases, setReleases] = useState<Release[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterChannel>('all');
  const [openId, setOpenId] = useState<number | null>(null);

  useEffect(() => {
    fetchWithCache('https://api.github.com/repos/Darkx-dev/ShonenX/releases')
      .then((data) => {
        if (Array.isArray(data)) {
          setReleases(data);
          if (data.length > 0) setOpenId(data[0].id);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredReleases = releases.filter((r) => {
    if (filter === 'stable') return !r.prerelease;
    if (filter === 'prerelease') return r.prerelease;
    return true;
  });

  const filters: { key: FilterChannel; label: string }[] = [
    { key: 'all', label: 'All' },
    { key: 'stable', label: 'Stable' },
    { key: 'prerelease', label: 'Pre-release' },
  ];

  const renderInline = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
    return parts.map((part, idx) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={idx} className="text-on-surface font-semibold">{part.slice(2, -2)}</strong>;
      }
      if (part.startsWith('`') && part.endsWith('`')) {
        return (
          <code key={idx} className="rounded bg-surface-container px-1.5 py-0.5 font-mono text-xs text-on-surface">
            {part.slice(1, -1)}
          </code>
        );
      }
      return part;
    });
  };

  return (
    <div className="min-h-screen pt-10 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-surface-low/70 backdrop-blur-md hover:bg-surface-container px-4 py-2 font-mono text-xs text-on-surface-variant hover:text-on-surface transition-colors mb-10"
        >
          <ArrowLeft size={13} /> Back
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-3">
              Release History
            </span>
            <h1 className="font-display font-bold text-5xl md:text-7xl tracking-[-0.04em] leading-[0.9] text-on-surface">
              Change<span className="text-on-surface-variant">logs.</span>
            </h1>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full bg-surface-low/70 backdrop-blur-md p-1 self-start md:self-auto">
            {filters.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`relative rounded-full font-mono text-xs px-4 py-2 transition-colors cursor-pointer ${
                    active ? 'text-on-surface font-semibold' : 'text-on-surface-variant hover:text-on-surface'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="changelog-filter-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-surface-high -z-10"
                    />
                  )}
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {loading ? (
          <div className="flex justify-center items-center py-24">
            <Loader2 className="w-7 h-7 text-shonen-red animate-spin" />
          </div>
        ) : filteredReleases.length === 0 ? (
          <div className="py-24 font-mono text-sm text-on-surface-variant">
            No releases found for this channel.
          </div>
        ) : (
          <div className="flex flex-col gap-[3px]">
            {filteredReleases.map((release, index) => {
              const isOpen = openId === release.id;
              const isFirst = index === 0;
              const isLast = index === filteredReleases.length - 1;
              const radiusClass =
                filteredReleases.length === 1
                  ? 'rounded-[26px]'
                  : isFirst
                  ? 'rounded-t-[26px] rounded-b-[6px]'
                  : isLast
                  ? 'rounded-t-[6px] rounded-b-[26px]'
                  : 'rounded-[6px]';

              const dateLabel = new Date(release.published_at).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              });

              return (
                <motion.article
                  key={release.id}
                  layout={!shouldReduceMotion}
                  transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                  className={`backdrop-blur-md transition-colors px-6 md:px-8 ${radiusClass} ${
                    isOpen
                      ? 'bg-surface-container/75'
                      : 'bg-surface-low/70 hover:bg-surface-container/50'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenId(isOpen ? null : release.id)}
                    className="w-full py-5 md:py-6 flex flex-wrap items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex flex-wrap items-baseline gap-3 md:gap-4">
                      <h2 className="font-display font-bold text-2xl md:text-3xl tracking-tight text-on-surface group-hover:text-shonen-red transition-colors">
                        {release.tag_name}
                      </h2>
                      {index === 0 && (
                        <span className="rounded-full bg-shonen-red text-black px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase">
                          Latest
                        </span>
                      )}
                      {release.prerelease && (
                        <span className="rounded-full bg-primary-container text-on-primary-container px-2.5 py-0.5 font-mono text-[10px] font-medium">
                          Pre-release
                        </span>
                      )}
                      {release.name && release.name !== release.tag_name && (
                        <span className="font-sans text-sm text-on-surface-variant hidden sm:inline">
                          {release.name}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-mono text-xs text-on-surface-variant">
                        {dateLabel}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                        className={isOpen ? 'text-shonen-red' : 'text-on-surface-variant'}
                      >
                        <ChevronDown size={17} />
                      </motion.span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.2, 0, 0, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="pb-7 pt-1 grid grid-cols-1 lg:grid-cols-12 gap-8">
                          <div className="lg:col-span-8 font-sans text-sm text-on-surface-variant leading-relaxed space-y-2">
                            {release.body ? (
                              release.body.split('\n').map((line, i) => {
                                const trimmed = line.trim();
                                if (!trimmed) return null;

                                if (trimmed.startsWith('###') || trimmed.startsWith('##')) {
                                  return (
                                    <h3 key={i} className="font-display text-on-surface font-semibold text-base pt-2">
                                      {trimmed.replace(/^#{2,3}\s*/, '')}
                                    </h3>
                                  );
                                }

                                if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                                  return (
                                    <div key={i} className="flex gap-2.5">
                                      <span className="text-shonen-red select-none">·</span>
                                      <span>{renderInline(trimmed.slice(2))}</span>
                                    </div>
                                  );
                                }

                                return <p key={i}>{renderInline(trimmed)}</p>;
                              })
                            ) : (
                              <p className="italic">No release notes provided.</p>
                            )}
                          </div>

                          {release.assets && release.assets.length > 0 && (
                            <div className="lg:col-span-4 flex flex-col gap-[3px] self-start">
                              <span className="font-mono text-[10px] uppercase tracking-widest text-on-surface-variant mb-2">
                                Downloads
                              </span>
                              {release.assets.map((asset, aIdx) => {
                                const aRadius =
                                  release.assets.length === 1
                                    ? 'rounded-2xl'
                                    : aIdx === 0
                                    ? 'rounded-t-2xl rounded-b-[6px]'
                                    : aIdx === release.assets.length - 1
                                    ? 'rounded-t-[6px] rounded-b-2xl'
                                    : 'rounded-[6px]';

                                return (
                                  <a
                                    key={asset.name}
                                    href={asset.browser_download_url}
                                    className={`bg-surface-high/70 hover:bg-surface-high px-4 py-2.5 flex items-center justify-between gap-3 text-xs font-mono text-on-surface transition-colors ${aRadius}`}
                                  >
                                    <span className="inline-flex items-center gap-2 min-w-0">
                                      <Download size={12} className="text-shonen-red shrink-0" />
                                      <span className="truncate">{asset.name}</span>
                                    </span>
                                    <span className="text-[11px] text-on-surface-variant shrink-0">
                                      {(asset.size / (1024 * 1024)).toFixed(1)}MB
                                    </span>
                                  </a>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

"use client";
import React, { useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Download, Loader2, ArrowLeft } from 'lucide-react';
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

  useEffect(() => {
    fetchWithCache('https://api.github.com/repos/Darkx-dev/ShonenX/releases')
      .then(data => {
        if (Array.isArray(data)) {
          setReleases(data);
        }
        setLoading(false);
      })
      .catch(err => {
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
    <div className="min-h-screen bg-surface pt-10 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-surface-low hover:bg-surface-container px-4 py-2 font-mono text-xs text-on-surface-variant hover:text-on-surface transition-colors mb-10"
        >
          <ArrowLeft size={13} /> Back
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-14">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-3">
              Release History
            </span>
            <h1 className="font-display font-bold text-5xl md:text-7xl tracking-[-0.04em] leading-[0.9] text-on-surface">
              Change<span className="text-on-surface-variant">logs.</span>
            </h1>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full bg-surface-low p-1 self-start md:self-auto">
            {filters.map((f) => {
              const active = filter === f.key;
              return (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => setFilter(f.key)}
                  className={`relative rounded-full font-mono text-xs px-4 py-2 transition-colors ${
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
          <div className="flex flex-col gap-6">
            {filteredReleases.map((release, index) => (
              <motion.article
                key={release.id}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, ease: [0.2, 0, 0, 1] }}
                className={`rounded-[28px] p-7 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 ${
                  index === 0 ? 'bg-surface-container' : 'bg-surface-low'
                }`}
              >
                <div className="lg:col-span-4 flex flex-col gap-3">
                  <div className="flex items-center gap-2 flex-wrap">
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
                  </div>

                  <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight text-on-surface">
                    {release.tag_name}
                  </h2>

                  {release.name && release.name !== release.tag_name && (
                    <p className="font-sans text-sm text-on-surface-variant">{release.name}</p>
                  )}

                  <span className="font-mono text-xs text-on-surface-variant">
                    {new Date(release.published_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>

                  {release.assets && release.assets.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {release.assets.map((asset) => (
                        <a
                          key={asset.name}
                          href={asset.browser_download_url}
                          className="inline-flex items-center gap-1.5 rounded-full bg-surface-high hover:bg-surface-highest px-3 py-1.5 text-[11px] font-mono text-on-surface transition-colors"
                        >
                          <Download size={11} className="text-shonen-red" />
                          <span className="truncate max-w-[180px]">{asset.name}</span>
                          <span className="text-on-surface-variant">
                            {(asset.size / (1024 * 1024)).toFixed(1)}MB
                          </span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                <div className="lg:col-span-8 font-sans text-sm text-on-surface-variant leading-relaxed space-y-2.5">
                  {release.body ? (
                    release.body.split('\n').map((line, i) => {
                      const trimmed = line.trim();
                      if (!trimmed) return null;

                      if (trimmed.startsWith('###') || trimmed.startsWith('##')) {
                        return (
                          <h3 key={i} className="font-display text-on-surface font-semibold text-base pt-3">
                            {trimmed.replace(/^#{2,3}\s*/, '')}
                          </h3>
                        );
                      }

                      if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                        return (
                          <div key={i} className="flex gap-3">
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
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

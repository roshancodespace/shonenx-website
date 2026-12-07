"use client";
import React from 'react';
import { Github, GitCommit, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { DiscordIcon } from './DiscordIcon';

export function Footer() {
  return (
    <footer className="bg-surface pt-20 pb-12">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 pb-12 mb-8">
          <div>
            <h2 className="font-display font-bold text-5xl md:text-7xl tracking-[-0.04em] leading-[0.9] text-on-surface mb-5">
              Shonen<span className="text-shonen-red">X</span>.
            </h2>
            <p className="font-sans text-sm text-on-surface-variant max-w-md leading-relaxed">
              A solo-developed, open-source project. Inspect the code, compile from source, or contribute on GitHub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/changelogs"
              className="rounded-full bg-surface-container hover:bg-surface-high text-on-surface px-6 py-3 transition-colors inline-flex items-center gap-2 text-xs font-medium"
            >
              <GitCommit size={14} />
              Changelogs
            </Link>
            <a
              href="https://discord.gg/uJyXZYSmH4"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-surface-container hover:bg-surface-high text-on-surface px-6 py-3 transition-colors inline-flex items-center gap-2 text-xs font-medium"
            >
              <DiscordIcon size={14} />
              Discord
            </a>
            <a
              href="https://github.com/roshancodespace/ShonenX"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-on-surface text-surface hover:bg-shonen-red hover:text-black px-6 py-3 transition-colors inline-flex items-center gap-2 text-xs font-semibold"
            >
              <Github size={14} />
              GitHub Repo
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 font-mono text-[11px] text-on-surface-variant">
          <div>
            Built by{' '}
            <a
              href="https://github.com/roshancodespace"
              target="_blank"
              rel="noreferrer"
              className="text-on-surface hover:text-shonen-red transition-colors inline-flex items-center gap-1"
            >
              @roshancodespace <ExternalLink size={10} />
            </a>
          </div>

          <div className="flex gap-6 flex-wrap">
            <a
              href="https://github.com/roshancodespace/ShonenX/blob/main/docs/privacy-policy.md"
              target="_blank"
              rel="noreferrer"
              className="hover:text-on-surface transition-colors"
            >
              Privacy Policy
            </a>
            <a href="/#disclaimer" className="hover:text-on-surface transition-colors">
              Legal &amp; DMCA
            </a>
            <a
              href="https://github.com/roshancodespace/ShonenX/blob/main/LICENSE"
              target="_blank"
              rel="noreferrer"
              className="hover:text-on-surface transition-colors"
            >
              GPL-3.0
            </a>
            <Link href="/changelogs" className="hover:text-on-surface transition-colors">
              Releases
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

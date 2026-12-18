"use client";
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Smartphone, Monitor, HardDrive, Download, Terminal, Loader2, Check, Copy, AlertTriangle } from 'lucide-react';
import { usePlatformDetect } from '../hooks/usePlatformDetect';
import { fetchWithCache } from '../lib/fetchWithCache';
import { useRemoteConfig } from '../hooks/useRemoteConfig';

interface ReleaseAsset {
  name: string;
  browser_download_url: string;
  size: number;
  download_count: number;
}

interface Release {
  name: string;
  tag_name: string;
  prerelease: boolean;
  published_at: string;
  assets: ReleaseAsset[];
}

type OSKey = 'android' | 'ios' | 'windows' | 'macos' | 'linux';

export function Downloads() {
  const { platform } = usePlatformDetect();
  const shouldReduceMotion = useReducedMotion();
  const config = useRemoteConfig();
  const [releases, setReleases] = useState<Release[]>([]);
  const [loading, setLoading] = useState(true);
  const [usePrerelease, setUsePrerelease] = useState(false);
  const [selectedOS, setSelectedOS] = useState<OSKey>('android');
  const [copiedScript, setCopiedScript] = useState(false);

  useEffect(() => {
    if (platform === 'mac') {
      setSelectedOS('macos');
    } else if (
      platform === 'windows' ||
      platform === 'linux' ||
      platform === 'android' ||
      platform === 'ios'
    ) {
      setSelectedOS(platform);
    }
  }, [platform]);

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

  const stableReleases = releases.filter(r => !r.prerelease);
  const preReleases = releases.filter(r => r.prerelease);

  const latestStable = stableReleases[0];
  const latestPre = preReleases[0];
  const isPrereleaseNewer = latestPre && latestStable && new Date(latestPre.published_at) > new Date(latestStable.published_at);

  const targetRelease = usePrerelease ? (latestPre || latestStable) : (latestStable || releases[0]);
  const currentVersion = targetRelease?.tag_name || '—';
  const publishedDate = targetRelease?.published_at
    ? new Date(targetRelease.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
    : '';

  const androidAssets = targetRelease?.assets?.filter(a => a.name.endsWith('.apk')) || [];
  const arm64 = androidAssets.find(a => a.name.includes('arm64-v8a'));
  const armv7 = androidAssets.find(a => a.name.includes('armeabi-v7a'));
  const x86 = androidAssets.find(a => a.name.includes('x86_64'));

  const winExe = targetRelease?.assets?.find(a => a.name.endsWith('.exe'));
  const winZip = targetRelease?.assets?.find(a => a.name.endsWith('.zip') && a.name.includes('Portable'));

  const linuxBundle = targetRelease?.assets?.find(
    a => a.name.toLowerCase().endsWith('.zip') && a.name.toLowerCase().includes('linux')
  );

  const iosIpa = targetRelease?.assets?.find(
    a => a.name.toLowerCase().endsWith('.ipa')
  );

  const macDmg = targetRelease?.assets?.find(
    a => a.name.toLowerCase().endsWith('.dmg')
  );
  const macZip = targetRelease?.assets?.find(
    a =>
      a.name.toLowerCase().endsWith('.zip') &&
      (a.name.toLowerCase().includes('macos') || a.name.toLowerCase().includes('darwin'))
  );

  const copyInstallScript = () => {
    navigator.clipboard.writeText('bash <(curl -fsSL https://raw.githubusercontent.com/roshancodespace/ShonenX/main/install.sh)');
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  const getFormatSize = (bytes?: number) => {
    if (!bytes) return '';
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  const platforms: { key: OSKey; label: string; icon: React.ReactNode }[] = [
    { key: 'android', label: 'Android', icon: <Smartphone size={15} /> },
    { key: 'ios', label: 'iOS', icon: <Smartphone size={15} /> },
    { key: 'windows', label: 'Windows', icon: <Monitor size={15} /> },
    { key: 'macos', label: 'macOS', icon: <Monitor size={15} /> },
    { key: 'linux', label: 'Linux', icon: <HardDrive size={15} /> },
  ];

  return (
    <section id="download" className="py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-5 md:px-12">
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: [0.2, 0, 0, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-shonen-red block mb-3">
              Releases
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-6xl tracking-[-0.03em] leading-[0.92] text-on-surface">
              Get the app.
              <br />
              <span className="text-on-surface-variant">Free forever.</span>
            </h2>
          </div>

          <div className="inline-flex items-center gap-1 rounded-full bg-surface-low/70 backdrop-blur-md p-1 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setUsePrerelease(false)}
              className={`relative rounded-full font-mono text-xs px-4 py-2 transition-colors ${
                !usePrerelease ? 'text-on-surface font-semibold' : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {!usePrerelease && (
                <motion.span
                  layoutId="release-channel-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-surface-high -z-10"
                />
              )}
              Stable
            </button>
            <button
              type="button"
              onClick={() => setUsePrerelease(true)}
              className={`relative rounded-full font-mono text-xs px-4 py-2 transition-colors inline-flex items-center gap-2 ${
                usePrerelease ? 'text-on-primary-container font-semibold' : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {usePrerelease && (
                <motion.span
                  layoutId="release-channel-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-primary-container -z-10"
                />
              )}
              Pre-release
              {!!isPrereleaseNewer && !usePrerelease && (
                <span className="rounded-full bg-shonen-red text-black px-1.5 py-0.5 text-[9px] font-bold leading-none">
                  NEW
                </span>
              )}
            </button>
          </div>
        </motion.div>

        {loading ? (
          <div className="w-full flex items-center justify-center py-20">
            <Loader2 className="animate-spin text-shonen-red" size={28} />
          </div>
        ) : config && config.downloadsEnabled === false ? (
          <div className="rounded-[28px] bg-primary-container text-on-primary-container p-10 md:p-14 text-center flex flex-col items-center justify-center">
            <AlertTriangle className="text-shonen-red mb-4" size={32} />
            <h3 className="font-display font-bold text-2xl md:text-3xl mb-3">Downloads Temporarily Paused</h3>
            <p className="font-sans text-sm text-on-primary-container/80 max-w-md mb-6">
              Check the announcements or visit our GitHub releases page directly for status updates.
            </p>
            <a
              href="https://github.com/roshancodespace/ShonenX/releases"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-shonen-red text-black px-6 py-3 text-xs font-semibold tracking-wide hover:bg-on-primary-container transition-colors"
            >
              <Download size={14} /> View GitHub Releases
            </a>
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2">
              {platforms.map((p) => {
                const isSelected = selectedOS === p.key;
                const isDetected = platform === p.key;
                return (
                  <button
                    key={p.key}
                    type="button"
                    onClick={() => setSelectedOS(p.key)}
                    className={`relative rounded-full px-5 py-2.5 text-xs font-medium inline-flex items-center gap-2 transition-colors ${
                      isSelected ? 'text-on-surface' : 'text-on-surface-variant hover:text-on-surface bg-surface-low/70 backdrop-blur-md'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="os-tab-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-surface-container -z-10"
                      />
                    )}
                    <span className={isSelected ? 'text-shonen-red' : ''}>{p.icon}</span>
                    <span>{p.label}</span>
                    {isDetected && (
                      <span className="w-1.5 h-1.5 rounded-full bg-shonen-red" title="Detected OS" />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedOS}-${usePrerelease}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: [0.2, 0, 0, 1] }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-[3px]"
              >
                <div className="lg:col-span-6 bg-surface-low/70 backdrop-blur-md p-7 md:p-11 rounded-t-[26px] rounded-b-[6px] lg:rounded-l-[26px] lg:rounded-r-[6px] flex flex-col justify-center gap-3">
                  <div className="flex items-center gap-3 font-mono text-xs text-on-surface-variant">
                    <span className="text-shonen-red font-semibold">{currentVersion}</span>
                    {publishedDate && <span>· {publishedDate}</span>}
                  </div>

                  {selectedOS === 'android' && (
                    <>
                      <h3 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.03em] text-on-surface">
                        Android Mobile &amp; TV
                      </h3>
                      <p className="font-sans text-sm text-on-surface-variant leading-relaxed max-w-md">
                        Download the universal or architecture-specific APK. Most modern phones and Android TVs use ARM64-v8a—includes experimental dedicated TV mode.
                      </p>
                    </>
                  )}

                  {selectedOS === 'ios' && (
                    <>
                      <h3 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.03em] text-on-surface">
                        iOS (Unsigned)
                      </h3>
                      <p className="font-sans text-sm text-on-surface-variant leading-relaxed max-w-md">
                        Provided as an unsigned IPA. Sideload using AltStore, SideStore, TrollStore, or Sideloadly.
                      </p>
                    </>
                  )}

                  {selectedOS === 'windows' && (
                    <>
                      <h3 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.03em] text-on-surface">
                        Windows Desktop
                      </h3>
                      <p className="font-sans text-sm text-on-surface-variant leading-relaxed max-w-md">
                        Install natively with the setup executable or extract the portable archive anywhere.
                      </p>
                    </>
                  )}

                  {selectedOS === 'macos' && (
                    <>
                      <h3 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.03em] text-on-surface">
                        macOS Desktop
                      </h3>
                      <p className="font-sans text-sm text-on-surface-variant leading-relaxed max-w-md">
                        Install via the DMG image or extract the macOS release archive directly to Applications.
                      </p>
                    </>
                  )}

                  {selectedOS === 'linux' && (
                    <>
                      <h3 className="font-display font-bold text-3xl md:text-5xl tracking-[-0.03em] text-on-surface">
                        Linux Native
                      </h3>
                      <p className="font-sans text-sm text-on-surface-variant leading-relaxed max-w-md">
                        Run the one-line install script in your terminal or grab the compressed release bundle directly.
                      </p>
                    </>
                  )}
                </div>

                <div className="lg:col-span-6 bg-surface-low/70 backdrop-blur-md p-7 md:p-11 rounded-t-[6px] rounded-b-[26px] lg:rounded-r-[26px] lg:rounded-l-[6px] flex flex-col justify-center gap-[3px]">
                  {selectedOS === 'android' && (
                    <>
                      {arm64 && (
                        <a
                          href={arm64.browser_download_url}
                          className={`w-full bg-shonen-red text-black hover:bg-on-primary-container transition-colors px-6 py-4 flex items-center justify-between text-sm font-semibold ${
                            !armv7 && !x86 ? 'rounded-[22px]' : 'rounded-t-[22px] rounded-b-[6px]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Download size={16} /> ARM64-v8a (Recommended)
                          </span>
                          <span className="font-mono text-xs opacity-75">{getFormatSize(arm64.size)}</span>
                        </a>
                      )}
                      {armv7 && (
                        <a
                          href={armv7.browser_download_url}
                          className={`w-full bg-surface-container/90 hover:bg-surface-high text-on-surface transition-colors px-6 py-3.5 flex items-center justify-between text-xs font-medium ${
                            !x86 ? 'rounded-t-[6px] rounded-b-[22px]' : 'rounded-[6px]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            <Download size={14} /> ARMeabi-v7a
                          </span>
                          <span className="font-mono text-[11px] text-on-surface-variant">{getFormatSize(armv7.size)}</span>
                        </a>
                      )}
                      {x86 && (
                        <a
                          href={x86.browser_download_url}
                          className="w-full rounded-t-[6px] rounded-b-[22px] bg-surface-container/90 hover:bg-surface-high text-on-surface transition-colors px-6 py-3.5 flex items-center justify-between text-xs font-medium"
                        >
                          <span className="inline-flex items-center gap-2">
                            <Download size={14} /> x86_64
                          </span>
                          <span className="font-mono text-[11px] text-on-surface-variant">{getFormatSize(x86.size)}</span>
                        </a>
                      )}
                      {androidAssets.length === 0 && (
                        <p className="text-xs text-on-surface-variant font-mono">No Android builds in this release.</p>
                      )}
                    </>
                  )}

                  {selectedOS === 'ios' && (
                    <>
                      {iosIpa ? (
                        <a
                          href={iosIpa.browser_download_url}
                          className="w-full rounded-[22px] bg-shonen-red text-black hover:bg-on-primary-container transition-colors px-6 py-4 flex items-center justify-between text-sm font-semibold"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Download size={16} /> Unsigned IPA (.ipa)
                          </span>
                          <span className="font-mono text-xs opacity-75">{getFormatSize(iosIpa.size)}</span>
                        </a>
                      ) : (
                        <p className="text-xs text-on-surface-variant font-mono">No iOS builds in this release.</p>
                      )}
                    </>
                  )}

                  {selectedOS === 'windows' && (
                    <>
                      {winExe && (
                        <a
                          href={winExe.browser_download_url}
                          className={`w-full bg-shonen-red text-black hover:bg-on-primary-container transition-colors px-6 py-4 flex items-center justify-between text-sm font-semibold ${
                            winZip ? 'rounded-t-[22px] rounded-b-[6px]' : 'rounded-[22px]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Download size={16} /> Windows Installer (.exe)
                          </span>
                          <span className="font-mono text-xs opacity-75">{getFormatSize(winExe.size)}</span>
                        </a>
                      )}
                      {winZip && (
                        <a
                          href={winZip.browser_download_url}
                          className={`w-full bg-surface-container/90 hover:bg-surface-high text-on-surface transition-colors px-6 py-3.5 flex items-center justify-between text-xs font-medium ${
                            winExe ? 'rounded-t-[6px] rounded-b-[22px]' : 'rounded-[22px]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            <Download size={14} /> Portable Archive (.zip)
                          </span>
                          <span className="font-mono text-[11px] text-on-surface-variant">{getFormatSize(winZip.size)}</span>
                        </a>
                      )}
                      {!winExe && !winZip && (
                        <p className="text-xs text-on-surface-variant font-mono">No Windows builds in this release.</p>
                      )}
                    </>
                  )}

                  {selectedOS === 'macos' && (
                    <>
                      {macDmg && (
                        <a
                          href={macDmg.browser_download_url}
                          className={`w-full bg-shonen-red text-black hover:bg-on-primary-container transition-colors px-6 py-4 flex items-center justify-between text-sm font-semibold ${
                            macZip ? 'rounded-t-[22px] rounded-b-[6px]' : 'rounded-[22px]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Download size={16} /> macOS Disk Image (.dmg)
                          </span>
                          <span className="font-mono text-xs opacity-75">{getFormatSize(macDmg.size)}</span>
                        </a>
                      )}
                      {macZip && (
                        <a
                          href={macZip.browser_download_url}
                          className={`w-full bg-surface-container/90 hover:bg-surface-high text-on-surface transition-colors px-6 py-3.5 flex items-center justify-between text-xs font-medium ${
                            macDmg ? 'rounded-t-[6px] rounded-b-[22px]' : 'rounded-[22px]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2">
                            <Download size={14} /> macOS Archive (.zip)
                          </span>
                          <span className="font-mono text-[11px] text-on-surface-variant">{getFormatSize(macZip.size)}</span>
                        </a>
                      )}
                      {!macDmg && !macZip && (
                        <p className="text-xs text-on-surface-variant font-mono">No macOS builds in this release.</p>
                      )}
                    </>
                  )}

                  {selectedOS === 'linux' && (
                    <>
                      {linuxBundle && (
                        <a
                          href={linuxBundle.browser_download_url}
                          className="w-full rounded-t-[22px] rounded-b-[6px] bg-shonen-red text-black hover:bg-on-primary-container transition-colors px-6 py-4 flex items-center justify-between text-sm font-semibold"
                        >
                          <span className="inline-flex items-center gap-2.5">
                            <Download size={16} /> Linux Bundle (.zip)
                          </span>
                          <span className="font-mono text-xs opacity-75">{getFormatSize(linuxBundle.size)}</span>
                        </a>
                      )}
                      <div
                        className={`bg-surface-container/90 p-4 flex items-center justify-between gap-3 ${
                          linuxBundle ? 'rounded-t-[6px] rounded-b-[22px]' : 'rounded-[22px]'
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <Terminal size={15} className="text-shonen-red shrink-0" />
                          <code className="font-mono text-xs text-on-surface truncate">
                            bash &lt;(curl -fsSL https://raw.githubusercontent.com/roshancodespace/ShonenX/main/install.sh)
                          </code>
                        </div>
                        <button
                          type="button"
                          onClick={copyInstallScript}
                          className="shrink-0 rounded-full bg-surface-high hover:bg-surface-highest text-on-surface px-3.5 py-1.5 font-mono text-[11px] transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                        >
                          {copiedScript ? <Check size={12} className="text-shonen-red" /> : <Copy size={12} />}
                          {copiedScript ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}

import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Announcements } from "../components/Announcements";
import { AdSupportPrompt } from "../components/AdSupportPrompt";
import "../index.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://shonenx.vercel.app";

export const viewport: Viewport = {
  themeColor: "#060608",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "ShonenX — Minimalist Anime & Manga Client",
    template: "%s | ShonenX",
  },
  description:
    "An open-source, minimalist anime and manga client with multi-tracker sync (AniList, MyAnimeList, Kitsu, Simkl, Trakt), offline downloads, airing alerts, and zero telemetry.",
  applicationName: "ShonenX",
  keywords: [
    "ShonenX",
    "anime client",
    "manga reader",
    "open-source anime app",
    "AniList",
    "MyAnimeList",
    "Kitsu",
    "Simkl",
    "Trakt",
    "Aniyomi",
    "Mihon",
    "Tachiyomi",
    "Kotatsu",
    "CloudStream",
    "GPL-3.0",
  ],
  authors: [{ name: "roshancodespace", url: "https://github.com/roshancodespace" }],
  creator: "roshancodespace",
  category: "Entertainment",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "ShonenX",
    url: SITE_URL,
    title: "ShonenX — Minimalist Anime & Manga Client",
    description:
      "Read. Watch. Track. An open-source, ad-free anime and manga client with multi-tracker sync and zero telemetry.",
    images: [
      {
        url: "https://res.cloudinary.com/dscoexe9l/image/upload/v1781979110/Screenshot_20260620_211126_bsnvdk.jpg",
        alt: "ShonenX — Minimalist Anime & Manga Client",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ShonenX — Minimalist Anime & Manga Client",
    description:
      "Open-source, ad-free anime and manga client synced across AniList, MyAnimeList, Kitsu, Simkl, and Trakt.",
    images: [
      "https://res.cloudinary.com/dscoexe9l/image/upload/v1781979110/Screenshot_20260620_211126_bsnvdk.jpg",
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "ShonenX",
  applicationCategory: "MultimediaApplication",
  operatingSystem: "Android, iOS, Windows, macOS, Linux",
  license: "https://www.gnu.org/licenses/gpl-3.0.html",
  url: SITE_URL,
  downloadUrl: "https://github.com/roshancodespace/ShonenX/releases",
  codeRepository: "https://github.com/roshancodespace/ShonenX",
  description:
    "Minimalist, open-source anime and manga client with multi-tracker sync, offline downloads, airing alerts, and zero telemetry.",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  author: {
    "@type": "Person",
    name: "roshancodespace",
    url: "https://github.com/roshancodespace",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://api.github.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://api.github.com" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${plusJakarta.variable} ${bricolage.variable} ${jetbrainsMono.variable} min-h-screen bg-surface text-on-surface font-sans selection:bg-shonen-red selection:text-black antialiased flex flex-col`}>
        {/* Zen-inspired seamless low-key monochrome mesh gradient (pure CSS, zero blur cost) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[#060608]"
          style={{
            background: [
              'radial-gradient(ellipse 75% 52% at 50% 4%, rgba(255,255,255,0.105), rgba(255,255,255,0.03) 40%, transparent 72%)',
              'radial-gradient(ellipse 62% 48% at 16% 32%, rgba(214,218,230,0.068), transparent 72%)',
              'radial-gradient(ellipse 66% 52% at 84% 26%, rgba(226,228,238,0.058), transparent 74%)',
              'radial-gradient(ellipse 70% 56% at 76% 86%, rgba(196,202,218,0.082), transparent 72%)',
              'radial-gradient(ellipse 64% 50% at 18% 84%, rgba(240,240,246,0.058), transparent 70%)',
              'radial-gradient(ellipse 58% 40% at 48% 54%, rgba(220,222,232,0.048), transparent 74%)',
              'radial-gradient(ellipse 100% 90% at 50% 50%, transparent 40%, rgba(0,0,0,0.58) 100%)',
            ].join(', '),
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 opacity-[0.105] bg-noise-overlay mix-blend-soft-light"
        />
        {/* Subtle bottom progressive fading blur overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-0 h-20 md:h-24 z-[35] rotate-180"
        >
          <div className="sx-blur-layer sx-blur-1" />
          <div className="sx-blur-layer sx-blur-2" />
          <div className="sx-blur-layer sx-blur-3" />
          <div className="sx-blur-layer sx-blur-4" />
          <div className="sx-blur-layer sx-blur-5" />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, rgba(6,6,8,0.52) 0%, rgba(6,6,8,0.18) 46%, transparent 100%)',
            }}
          />
        </div>
        <Header />
        <main className="flex-1 pt-20">
          <Announcements />
          <AdSupportPrompt />
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

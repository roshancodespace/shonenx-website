import type { Metadata } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";
import { Announcements } from "../components/Announcements";
import "../index.css";

const plusJakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "ShonenX — Minimalist Anime & Manga Client",
  description: "An open-source, extensible dashboard for tracking, reading, and watching anime and manga securely and privately.",
  keywords: "shonenx, anime, manga, tracking, AniList, MyAnimeList, open-source, reader, video player",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* <script data-cfasync="false" src="//d7oc8z3lu6svo.cloudfront.net/?lzcod=1737853"></script> */}
      </head>
      <body className={`${plusJakarta.variable} ${bricolage.variable} ${jetbrainsMono.variable} min-h-screen bg-surface text-on-surface font-sans selection:bg-shonen-red selection:text-black antialiased flex flex-col`}>
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_75%_50%_at_50%_-10%,rgba(255,255,255,0.085),transparent_70%),radial-gradient(ellipse_55%_45%_at_15%_55%,rgba(255,255,255,0.03),transparent_70%),radial-gradient(ellipse_60%_45%_at_85%_95%,rgba(212,212,216,0.045),transparent_70%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 opacity-[0.065] bg-noise-overlay mix-blend-soft-light"
        />
        <Header />
        <main className="flex-1 pt-20">
          <Announcements />
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}

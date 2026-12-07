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
        <script data-cfasync="false" src="//d7oc8z3lu6svo.cloudfront.net/?lzcod=1737853"></script>
      </head>
      <body className={`${plusJakarta.variable} ${bricolage.variable} ${jetbrainsMono.variable} min-h-screen bg-surface text-on-surface font-sans selection:bg-shonen-red selection:text-black antialiased flex flex-col`}>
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

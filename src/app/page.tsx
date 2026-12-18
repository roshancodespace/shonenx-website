import { Metadata } from 'next';
import { Hero } from "../components/Hero";
import { Compatibility } from "../components/Compatibility";
import { Features } from "../components/Features";
import { Ecosystem } from "../components/Ecosystem";
import { FAQ } from "../components/FAQ";
import { Downloads } from "../components/Downloads";
import { TreeShowcase } from "../components/TreeShowcase";
import { Disclaimer } from "../components/Disclaimer";

export const metadata: Metadata = {
  title: "ShonenX — Minimalist Anime & Manga Client",
  description:
    "An open-source, extensible dashboard for tracking, reading, and watching anime and manga with zero ads and zero telemetry.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Compatibility />
      <TreeShowcase />
      <Features />
      <Ecosystem />
      <FAQ />
      <Downloads />
      <Disclaimer />
    </>
  );
}

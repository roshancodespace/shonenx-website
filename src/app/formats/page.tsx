import { Metadata } from 'next';
import { FormatsList } from "../../components/FormatsList";

export const metadata: Metadata = {
  title: "Supported Formats",
  description:
    "Explore anime, TV shows, movies, manga, manhwa, and webtoons supported by ShonenX across five trackers and five extension engines.",
  alternates: {
    canonical: "/formats",
  },
  openGraph: {
    title: "Supported Formats | ShonenX",
    description:
      "Anime, TV shows, movies, manga, manhwa, and webtoons unified in one open-source client.",
    url: "/formats",
  },
};

export default function FormatsPage() {
  return <FormatsList />;
}

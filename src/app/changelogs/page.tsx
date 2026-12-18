import { Metadata } from 'next';
import { Changelogs } from "../../components/Changelogs";

export const metadata: Metadata = {
  title: "Changelogs",
  description:
    "Track the evolution of ShonenX. Stay up to date with the latest releases, features, improvements, and bug fixes.",
  alternates: {
    canonical: "/changelogs",
  },
  openGraph: {
    title: "Changelogs | ShonenX",
    description:
      "Latest releases, features, improvements, and bug fixes for ShonenX.",
    url: "/changelogs",
  },
};

export default function ChangelogsPage() {
  return <Changelogs />;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Toilets near you",
  description: "The closest toilets with a door code, sorted by distance, with directions.",
  alternates: { canonical: "/nearby" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

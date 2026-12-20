import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nearest toilet now",
  description: "In a hurry? The single closest toilet with a working code, and the way there.",
  // A one-tap shortcut, not something to land on from a search: kept out of results so it does not repeat "Toilets near you".
  robots: { index: false, follow: true },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

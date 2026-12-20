import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Toilet map",
  description: "Every toilet with a door code on one map. Tap a pin to see the code, or add one you know.",
  alternates: { canonical: "/map" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Top sharers",
  description: "The people who shared the most working toilet codes, near you and worldwide.",
  alternates: { canonical: "/leaders" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "What's new",
  description: "Every change to LooKey, newest first.",
  alternates: { canonical: "/changelog" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

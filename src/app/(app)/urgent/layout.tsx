import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nearest toilet now",
  description: "In a hurry? The single closest toilet with a working code, and the way there.",
  alternates: { canonical: "/urgent" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

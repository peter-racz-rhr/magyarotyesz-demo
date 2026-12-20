import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Feedback",
  description: "Tell us what is missing, what is broken or what would make LooKey better.",
  alternates: { canonical: "/feedback" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

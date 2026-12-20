import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sign in or register",
  description: "Create a free LooKey account with Google or your email to share toilet codes and keep your profile on every phone.",
  alternates: { canonical: "/login" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}

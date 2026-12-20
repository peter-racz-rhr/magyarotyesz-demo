"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Wordmark } from "@/components/wordmark";

// Splash: just the name for a moment, then the map. Looking needs nothing; the terms are asked for when someone first shares.
export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const target = "/map";
    router.prefetch(target);
    const timer = window.setTimeout(() => router.replace(target), 600);
    return () => window.clearTimeout(timer);
  }, [router]);

  return (
    <main className="grid min-h-dvh place-items-center bg-night">
      <h1 className="animate-in fade-in duration-700">
        <Wordmark />
      </h1>
      {/* For search engines and screen readers: the splash itself is only the name. */}
      <p className="sr-only">Toilet door codes near you, shared by people who needed them too. A free map of the codes for toilets in cafés, restaurants, malls and stations.</p>
      <nav className="sr-only" aria-label="LooKey">
        <Link href="/nearby">Toilets near you</Link>
        <Link href="/login">Sign in or register</Link>
        <Link href="/how-it-works">How it works</Link>
        <Link href="/leaders">Top sharers</Link>
      </nav>
    </main>
  );
}

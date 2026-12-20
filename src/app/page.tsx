"use client";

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
    </main>
  );
}

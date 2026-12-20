import type { Metadata, Viewport } from "next";
import "@fontsource-variable/instrument-sans/wdth.css";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { BackSwipe } from "@/components/back-swipe";
import { HapticsRunner } from "@/components/haptics-runner";
import { ServiceWorker } from "@/components/service-worker";
import { SyncRunner } from "@/components/sync-runner";
import { THEME_BOOT, ThemeRunner } from "@/lib/theme";

const SITE = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lookey.hu").replace(/\/+$/, "");
const TITLE = "LooKey: toilet door codes near you";
const DESCRIPTION =
  "A free map of toilet door codes in cafés, restaurants, malls and stations, shared by people who needed them too. Find the nearest toilet and its code in seconds.";

/* Tells search engines the site's name and logo, so results show "LooKey" with the right icon. */
const STRUCTURED = JSON.stringify([
  { "@context": "https://schema.org", "@type": "WebSite", name: "LooKey", url: SITE + "/" },
  { "@context": "https://schema.org", "@type": "Organization", name: "LooKey", url: SITE + "/", logo: SITE + "/icons/icon-512.png", email: "contact@lookey.hu" },
]);

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: TITLE, template: "%s · LooKey" },
  description: DESCRIPTION,
  openGraph: { type: "website", siteName: "LooKey", title: TITLE, description: DESCRIPTION, url: "/", images: [{ url: "/og.png", width: 1200, height: 630, alt: "LooKey: toilet door codes near you" }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/og.png"] },
  applicationName: "LooKey",
  appleWebApp: {
    capable: true,
    title: "LooKey",
    statusBarStyle: "black-translucent",
  },
  icons: {
    // The SVG one switches between black and white with the browser's light or dark look.
    icon: [{ url: "/icons/favicon.svg", type: "image/svg+xml" }, { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
  colorScheme: "dark light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="h-full antialiased" data-theme="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: STRUCTURED }} />
      </head>
      <body className="min-h-full">
        <ThemeRunner />
        <HapticsRunner />
        {children}
        <BackSwipe />
        <ServiceWorker />
        <SyncRunner />
        <Analytics />
      </body>
    </html>
  );
}

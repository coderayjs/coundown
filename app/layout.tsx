import type { Metadata, Viewport } from "next";
import { Oxanium } from "next/font/google";
import "./globals.css";

const oxanium = Oxanium({
  variable: "--font-oxanium",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "pumpcountdown.fun - Countdown to 2026 | The Biggest Pump",
  description: "Countdown to the BIGGEST PUMP of 2026! $PC is the official memecoin capturing the hype, FOMO, and explosive balldrop energy. Don't miss the final countdown!",
  keywords: ["BNB Chain", "token analysis", "paper hands", "diamond hands", "crypto trading", "blockchain analytics", "pumpcountdown.fun"],
  authors: [{ name: "pumpcountdown.fun" }],
  openGraph: {
    title: "pumpcountdown.fun - Countdown to 2026 | The Biggest Pump",
    description: "Countdown to the BIGGEST PUMP of 2026! $PC is the official memecoin capturing the hype, FOMO, and explosive balldrop energy.",
    type: "website",
    images: [
      {
        url: "/coundownlogo.jpg",
        width: 1200,
        height: 630,
        alt: "pumpcountdown.fun",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "pumpcountdown.fun - Countdown to 2026 | The Biggest Pump",
    description: "Countdown to the BIGGEST PUMP of 2026! $PC memecoin capturing the hype and explosive balldrop energy.",
    images: ["/coundownlogo.jpg"],
  },
  icons: {
    icon: "/coundownlogo.jpg",
    apple: "/coundownlogo.jpg",
    shortcut: "/coundownlogo.jpg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#15803d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
        <meta name="apple-mobile-web-app-title" content="pumpcountdown.fun" />
      </head>
      <body
        className={`${oxanium.variable} antialiased`}
        style={{ fontFamily: 'var(--font-oxanium), Helvetica, Arial, sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk, Hanken_Grotesk, JetBrains_Mono, Unbounded } from "next/font/google";
import "./globals.css";
import "./concept-a.css";
import "./concept-c.css";
import "./your-ai.css";
import "./your-ai-3.css";
import "@/sections/kit.css";

const display = Schibsted_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700", "800", "900"], variable: "--f-display", display: "swap" });
const body = Hanken_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--f-body", display: "swap" });
const brand = Unbounded({ subsets: ["latin"], weight: ["600"], variable: "--f-brand", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--f-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://lp.whatsable.app"),
  title: "WhatsAble",
  icons: { icon: "/favicon.svg" },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0B0B0B" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${brand.variable}`}>
      <body>{children}</body>
    </html>
  );
}

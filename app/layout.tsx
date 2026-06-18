import type { Metadata } from "next";
import { Inter } from "next/font/google";
import SmoothScroll from "./components/SmoothScroll";
import "./globals.css";

// Sentient (Fontshare) is loaded via @font-face in globals.css.
// Inter is the clean grotesque body face, paired against the editorial serif.
const body = Inter({ variable: "--font-body", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "Sensational Beauty Supply · Hair, wigs, cosmetics on Main St, Orange NJ",
  description:
    "The beauty counter on Main Street, Orange NJ. Wigs and bundles, braiding hair, cosmetics, skincare, and nail color, kept stocked and styled. 4.1 stars, 156 reviews. Open 7 days.",
  openGraph: {
    title: "Sensational Beauty Supply · Orange NJ",
    description: "Hair, wigs, cosmetics, skincare and nail color on Main Street.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${body.variable} antialiased`}>
      <body className="bg-paper text-ink paper-grain min-h-screen">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

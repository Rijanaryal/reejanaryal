import type { Metadata } from "next";
import { DM_Sans, Italiana } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["300", "400", "500"],
  display: "swap",
});

const italiana = Italiana({
  subsets: ["latin"],
  variable: "--font-display",
  weight: "400",
  display: "swap",
});

const siteURL = process.env.SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteURL),
  title: "Rijan Aryal — Developer & Builder",
  description:
    "Explore Rijan Aryal’s web projects, try his interactive AI Code Studio and get in touch with the Kathmandu-based developer.",
  openGraph: {
    title: "Rijan Aryal — Developer & Builder",
    description: "Explore Rijan’s projects and create an animation you can download as HTML.",
    images: ["/images/rijan-portrait.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${italiana.variable}`}>{children}</body>
    </html>
  );
}

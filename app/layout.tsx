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

export const metadata: Metadata = {
  title: "Rijan Aryal — Developer & Builder",
  description:
    "Rijan Aryal is a software developer in Kathmandu, Nepal. Building thoughtful web applications, scalable systems and useful digital experiences.",
  openGraph: {
    title: "Rijan Aryal — Developer & Builder",
    description: "Ideas into experiences. Software, systems and selected work.",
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

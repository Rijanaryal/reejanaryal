import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rijan Aryal — Developer & Builder",
  description:
    "Explore Rijan Aryal’s portfolio: web development, creative coding, selected projects, skills, resume and contact information. Based in Kathmandu, Nepal.",
  keywords: ["Rijan Aryal", "Rijan Aryal portfolio", "web developer Nepal", "CSIT student", "Next.js developer", "Kathmandu developer"],
  authors: [{ name: "Rijan Aryal", url: "https://rijanaryal.com.np" }],
  creator: "Rijan Aryal",
  metadataBase: new URL("https://rijanaryal.com.np"),
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg", shortcut: "/icon.svg", apple: "/icon.svg" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
  openGraph: {
    title: "Rijan Aryal — Developer & Builder",
    description: "Ideas into experiences. Software, systems and selected work by Rijan Aryal.",
    url: "https://rijanaryal.com.np",
    siteName: "Rijan Aryal",
    type: "website",
    images: ["/images/rijan-portrait.webp"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import LaptopPortfolio from "@/components/laptop/LaptopPortfolio";
import "@/components/laptop/reel.css";
import "@/components/laptop/styles.css";

const title = "Rijan Aryal — Software Developer";
const description =
  "Explore DevPulse, Nepal AI, ASCOL CSIT Hub and Resume Analyzer in Rijan Aryal’s interactive laptop portfolio.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: ["/laptop/portrait.webp"] },
};

export default function Home() {
  return <LaptopPortfolio />;
}

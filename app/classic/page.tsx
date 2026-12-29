import "../globals.css";
import Portfolio from "@/components/Portfolio";

export default function Home() {
  return <Portfolio aiEnabled={Boolean(process.env.OPENAI_API_KEY)} />;
}


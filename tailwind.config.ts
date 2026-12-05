import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        lavender: "#f5ecff",
        seashell: "#fdf4ee",
        skywash: "#e6f1ff",
        plum: "#5d4b7a",
        lilac: "#d7c6ee",
        mauve: "#817895",
        wisteria: "#897aa9",
        ink: "#564262",
        frame: "#61497d",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "Arial", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;

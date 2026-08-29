import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B1220",
        "ink-2": "#111A2B",
        monsoon: "#0F5C56",
        "monsoon-light": "#17847B",
        turmeric: "#E3A008",
        hibiscus: "#C8322A",
        paper: "#F2EFE6",
        mist: "#8A99A3",
        "mist-dark": "#5B6B73",
      },
      fontFamily: {
        display: ["var(--font-grotesk)", "sans-serif"],
        body: ["var(--font-plex)", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      backgroundImage: {
        "grid-fade": "radial-gradient(circle at 50% 0%, rgba(15,92,86,0.35), transparent 60%)",
      },
      keyframes: {
        lightOn: {
          "0%": { opacity: "0.15" },
          "100%": { opacity: "1" },
        },
        rise: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        rise: "rise 0.5s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;

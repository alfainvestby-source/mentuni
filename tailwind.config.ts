import type { Config } from "tailwindcss";

// Brand colours are RGB channels in src/index.css so opacity utilities work (text-ink/60).
const c = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: c("primary"), 2: c("primary-2") },
        accent: c("accent"),
        coral: c("coral"),
        lilac: c("lilac"),
        ink: c("ink"),
        dark: { DEFAULT: c("dark"), 2: c("dark-2") },
        mist: c("mist"),
        paper: c("paper"),
        muted: c("muted"),
      },
      keyframes: {
        marquee: { from: { transform: "translateX(0)" }, to: { transform: "translateX(-50%)" } },
        rise: { from: { opacity: "0", transform: "translateY(8px)" }, to: { opacity: "1", transform: "none" } },
        progress: { from: { width: "0" }, to: { width: "100%" } },
        land: { from: { opacity: "0", transform: "translateY(80px)" }, to: { opacity: "1", transform: "none" } },
        sway: { from: { transform: "translateX(-1.2%)" }, to: { transform: "translateX(1.2%)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-6px)" } },
      },
      animation: {
        marquee: "marquee 50s linear infinite",
        rise: "rise .45s ease-out both",
        float: "float 5s ease-in-out infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;

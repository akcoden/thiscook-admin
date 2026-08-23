import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#199716",
          dark: "#137811",
          light: "#e6f5e5"
        },
        ink: "#111111"
      },
      fontFamily: {
        sans: ["Pretendard", "sans-serif"]
      },
      borderRadius: {
        xl2: "1.25rem"
      },
      keyframes: {
        "slide-in": {
          "0%": { transform: "translateX(100%)" },
          "100%": { transform: "translateX(0)" }
        },
        "slide-out": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(100%)" }
        }
      },
      animation: {
        "slide-in": "slide-in 0.28s ease-out",
        "slide-out": "slide-out 0.28s ease-in"
      }
    }
  },
  plugins: []
};

export default config;

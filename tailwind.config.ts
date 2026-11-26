import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-plus-jakarta-sans)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        ink: "#172D3D",
        teal: "#285B63",
        green: {
          DEFAULT: "#4D8980",
          light: "#91B3AB",
        },
        ivory: "#F5F4EF",
        secondary: {
          DEFAULT: "#52636A",
          strong: "#40525A",
        },
        line: "#E2E5E1",
        "control-line": "#CBD5D1",
        "danger-text": "#8B3027",
        sage: {
          DEFAULT: "#DCE8E2",
          wash: "#EDF4F2",
          surface: "#EAF1EE",
          border: "#D5E3DE",
        },
        caution: "#C18B4B",
        // Brand core
        brand: {
          50:  "#EDF4F2",
          100: "#DCE8E2",
          200: "#BCD1CB",
          300: "#91B3AB",
          400: "#4D8980",
          500: "#285B63",
          600: "#214B52",
          700: "#1B3D43",
          800: "#172D3D",
          900: "#132633",
          950: "#0E1D26",
        },
        // Slate palette for backgrounds
        surface: {
          950: "#132633",
          900: "#172D3D",
          800: "#203744",
          700: "#36505D",
          600: "#52636A",
        },
        // Accent green
        accent: {
          50:  "#EAF1EE",
          400: "#4D8980",
          500: "#3D756D",
          600: "#285B63",
        },
      },
      backgroundImage: {
        "hero-gradient": "radial-gradient(ellipse 80% 80% at 50% -20%, rgba(40,91,99,0.13), transparent)",
        "cta-gradient": "radial-gradient(ellipse 80% 50% at 50% 50%, rgba(40,91,99,0.12), transparent)",
        "grid-pattern": "linear-gradient(rgba(40,91,99,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(40,91,99,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        "grid": "48px 48px",
      },
      boxShadow: {
        "glow-sm": "0 0 20px rgba(40,91,99,0.12)",
        "glow-md": "0 0 40px rgba(40,91,99,0.16)",
        "glow-lg": "0 0 80px rgba(40,91,99,0.2)",
        "card": "0 1px 3px rgba(0,0,0,0.4), 0 1px 2px rgba(0,0,0,0.5)",
        "card-hover": "0 4px 20px rgba(0,0,0,0.5), 0 0 0 1px rgba(148,163,184,0.08)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        "float": "float 6s ease-in-out infinite",
        "shimmer": "shimmer 2s infinite linear",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
export default config;

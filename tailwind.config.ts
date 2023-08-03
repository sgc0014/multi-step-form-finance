import { type Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        sans: ["'Manrope'"],
        Roboto: ["'Roboto"],
      },

      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        altBlack: {
          DEFAULT: "#343F52",
        },
        altBlack1: {
          DEFAULT: "#343434",
        },
        accent: {
          DEFAULT: "#0C4DA2",
          foreground: "hsl(var(--accent-foreground))",
        },
        lightBlue: {
          DEFAULT: "#E0E9FA",
          foreground: "hsl(var(--accent-foreground))",
        },
        styledRed: {
          DEFAULT: "#A43427FC",
          foreground: "hsl(var(--accent-foreground))",
        },
        darkFont: {
          DEFAULT: "#242424",
          foreground: "hsl(var(--accent-foreground))",
        },
        grey: {
          DEFAULT: "#60697B",
          foreground: "hsl(var(--accent-foreground))",
        },
        orange: {
          DEFAULT: "#F67D00",
          foreground: "hsl(var(--accent-foreground))",
        },

        altGrey1: {
          DEFAULT: "#cccccc",
          foreground: "hsl(var(--accent-foreground))",
        },
        altGrey: {
          DEFAULT: "#eee",
          foreground: "hsl(var(--accent-foreground))",
        },
        altGrey2: {
          DEFAULT: "#EAEAEA",
          foreground: "hsl(var(--accent-foreground))",
        },
        altGrey3: {
          DEFAULT: "#EBE6DBC9",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;

// tailwind.config.ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
       // Match the 'font-family' names from your CSS exactly
       heading: ['Stencil', 'sans-serif'],
       subheading: ['Supreme', 'sans-serif'],
       handwritten: ['Kalam', 'cursive'],
      },
    },
  },
  plugins: [],
};
export default config;
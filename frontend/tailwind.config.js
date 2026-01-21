import Dashboard from "@/pages/admin/dashboard";
import { color } from "bun";
import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        slate: "var(--color-slate)",
      },
    },
  },
  
  plugins: [daisyui, require('@tailwindcss/typography')],
  daisyui: {
    themes: [
      {
      corporate: {
        ...require ("daisyui/src/theming/themes") ["corporate"],
        "base-500" : "#f8fafc",
        "base-100" : "#ffffff",
        "base-200" : "#f9fafb",
        "base-300" : "#f3f4f6",
      },
    },
    {
       business: {
          ...require("daisyui/src/theming/themes")["business"],
          "base-500" : "#0f172a",
          "base-100": "#1e293b",
          "base-200": "#0f172a",
          "base-300": "#020617",
          
        },
      },
    ], 
  },
  safelist: [
    "alert-success",
    "alert-error",
    "alert-warning",
    "alert-info",
  ],
};
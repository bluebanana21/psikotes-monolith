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
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
      corporate: {
        ...require ("daisyui/src/theming/themes") ["corporate"],
        "base-100" : "#ffffff",
        "base-200" : "#f9fafb",
        "base-300" : "#f3f4f6",
        "slate": "#f8fafc",
      },
    },
    {
       business: {
          ...require("daisyui/src/theming/themes")["business"],
          "base-100": "#1e293b",
          "base-200": "#0f172a",
          "base-300": "#020617",
          "slate": "#0f172a",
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
import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: ["corporate"], // default corporate
  },
  safelist: [
    "alert-success",
    "alert-error",
    "alert-warning",
    "alert-info",
  ],
};
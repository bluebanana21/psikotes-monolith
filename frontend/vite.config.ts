import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default {
  plugins: [react(), tailwindcss()],

  server: {
    hmr: {
      path: "/vite-hmr",
    },

    host: true,
    port: 3000,

    allowedHosts: [
      "raking-handmade-cleaver.ngrok-free.dev",
      "10.0.0.60",
      "localhost",
      "onboard.persada.id",
      "psikotes.persada.id",
    ],

    proxy: {
      "/api": {
        target: "http://localhost:3005",
        changeOrigin: true,
      },

      "/uploads": {
        target: "http://localhost:3005",
        changeOrigin: true,
      },

      "/ws": {
        target: "ws://localhost:3005",
        ws: true,
        changeOrigin: true,
        rewriteWsOrigin: true,
      },
    },
  },
};

import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

const backend = process.env.BACKEND_URL ?? "http://127.0.0.1:3005";
const backendWs = backend.replace(/^http/, "ws");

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
      "psikotes.persada-staging.my.id",
    ],

    proxy: {
      "/api": {
        target: backend,
        changeOrigin: true,
      },

      "/uploads": {
        target: backend,
        changeOrigin: true,
      },

      "/ws": {
        target: backendWs,
        ws: true,
        changeOrigin: true,
        rewriteWsOrigin: true,
      },
    },
  },
};

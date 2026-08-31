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
    ],
    headers: {
      "Content-Security-Policy":
        "connect-src 'self' ws://localhost:3005 ws://10.0.0.60:3000 wss://raking-handmade-cleaver.ngrok-free.dev; default-src 'self'; img-src 'self' data: blob: https: http://localhost:3005 http://10.0.0.60:3005 https://img.icons8.com; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline';",
    },
    proxy: {
      "/api": {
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

import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  server: {
    host: true, // écoute sur toutes les adresses : le PC (127.0.0.1) ET le réseau Tailscale
    allowedHosts: [".ts.net"], // autorise les adresses Tailscale
    port: 5173,
    strictPort: true, // si le port est pris, Vite s'arrête au lieu d'en changer
    proxy: {
      "/api": "http://127.0.0.1:3001", // tout ce qui commence par /api va à SHONSU CORE
    },
  },
});
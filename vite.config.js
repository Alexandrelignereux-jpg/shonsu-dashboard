import { svelte } from "@sveltejs/vite-plugin-svelte";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte()],
  server: {
    host: "127.0.0.1", // adresse exigée par Spotify
    port: 5173,
    strictPort: true, // si le port est pris, Vite s'arrête au lieu d'en changer
  },
});
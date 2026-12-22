import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  // Served from the GitHub Pages project subpath
  // https://chipcreates.github.io/Solitude/
  base: "/Solitude/",
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.ico", "apple-touch-icon.png", "mask-icon.svg"],
      manifest: {
        name: "Solitude Solitaire",
        short_name: "Solitude",
        description: "A beautiful, privacy-first, offline-capable Solitaire game collection",
        theme_color: "#0f2d1a",
        background_color: "#131313",
        display: "standalone",
        orientation: "any",
        icons: [
          {
            src: "pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,wasm,mp3}"],
        // Oversized art (>2 MiB Workbox precache limit) is excluded from
        // precache and served via the runtime cache below instead, so the
        // service worker builds and these assets still work offline after
        // their first load. Precaching everything would be ~191 MB.
        globIgnores: [
          "assets/cards/the_guilded_mystery/**",
          "assets/cards/{jack,queen,king,joker}.svg",
          "assets/cards/back_{botanical,diamond_classic,navy_gold,red_lattice}.png",
          "assets/cards/card_back_{celestial,dragon}_*.png",
          "assets/solitude-logo.svg",
        ],
        runtimeCaching: [
          {
            urlPattern: ({ url, sameOrigin }) =>
              sameOrigin && url.pathname.includes("/assets/"),
            handler: "CacheFirst",
            options: {
              cacheName: "solitude-assets",
              expiration: {
                maxEntries: 300,
                maxAgeSeconds: 60 * 60 * 24 * 365,
              },
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],
  build: {
    outDir: "dist-web",
    emptyOutDir: true,
  },
});

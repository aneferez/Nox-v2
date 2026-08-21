import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/Nox-v2/" : "/",
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["nox-icon.jpg", "nox-icon-192.jpg", "nox-icon-512.jpg"],
      manifest: {
        name: "NOX — Own your time",
        short_name: "NOX",
        description: "A focused reminder and timeline application.",
        theme_color: "#000000",
        background_color: "#000000",
        display: "standalone",
        start_url: ".",
        icons: [
          {
            src: "nox-icon-192.jpg",
            sizes: "192x192",
            type: "image/jpeg",
            purpose: "any maskable",
          },
          {
            src: "nox-icon-512.jpg",
            sizes: "512x512",
            type: "image/jpeg",
            purpose: "any maskable",
          },
        ],
      },
    }),
  ],
  test: {
    environment: "jsdom",
    setupFiles: "./tests/setup.ts",
    clearMocks: true,
    restoreMocks: true,
    coverage: {
      provider: "v8",
      reporter: ["text", "json-summary", "html"],
      include: [
        "Home.tsx",
        "Reminders.tsx",
        "Timeline.tsx",
        "notifications.ts",
        "useReminders.ts",
      ],
      thresholds: {
        lines: 75,
        functions: 70,
        branches: 65,
        statements: 75,
      },
    },
  },
});

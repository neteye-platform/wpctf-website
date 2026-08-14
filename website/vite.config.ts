import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import wasm from "vite-plugin-wasm";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    vue({
      template: {
        // Assets under public/ are referenced by absolute URL and must stay
        // runtime URLs. Letting the compiler turn them into imports makes Vite
        // inline small files as data URIs that never invalidate when edited.
        transformAssetUrls: { includeAbsolute: false }
      }
    }),
    wasm(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    }
  },
  build: {
    // Tailwind v4 CSS needs @layer, color-mix() and @property.
    target: ["es2022", "chrome111", "edge111", "firefox128", "safari16.4"],
  },
})

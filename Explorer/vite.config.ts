import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import ui from '@nuxt/ui/vite'

// https://vite.dev/config/
export default defineConfig({
  // Project pages are served from https://<user>.github.io/Dungeons-of-Old/
  base: '/Dungeons-of-Old/',
  plugins: [
    vue(),
    vueDevTools(),
    // `clientBundle.scan` inlines every `i-*` icon it finds in source into the
    // bundle. Without it @iconify/vue falls back to fetching api.iconify.design
    // at runtime, which we don't want.
    ui({
      icon: { clientBundle: { scan: true } },
      components: { dirs: ['src/ui/components'] },
      autoImport: { dirs: ['src/stores', 'src/engine/types'] },
    }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    rollupOptions: {
      output: {
        entryFileNames: 'assets/explorer-[hash].js',
        chunkFileNames: 'assets/explorer-[name]-[hash].js',
        assetFileNames: 'assets/explorer-[name]-[hash][extname]',
      },
    },
  },
})

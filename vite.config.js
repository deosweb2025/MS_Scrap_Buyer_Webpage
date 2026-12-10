import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const moduleId = id.replace(/\\/g, '/')

          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(moduleId)) {
            return 'react-vendor'
          }

          if (/\/node_modules\/(framer-motion|motion-dom|motion-utils)\//.test(moduleId)) {
            return 'motion-vendor'
          }

          if (/\/node_modules\/gsap\//.test(moduleId)) {
            return 'gsap-vendor'
          }

          if (/\/node_modules\/lucide-react\//.test(moduleId)) {
            return 'icons-vendor'
          }
        },
      },
    },
  },
})

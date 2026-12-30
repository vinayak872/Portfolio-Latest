import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules\/(react|react-dom|scheduler)\//, priority: 5 },
            { name: 'three-core', test: /three\/build\/three.core.js/, priority: 4 },
            { name: 'three', test: /node_modules\/three\// },
            { name: 'fiber', test: /node_modules\/@react-three\// },
            {
              name: 'motion',
              test: /node_modules\/(gsap|framer-motion|motion-dom|motion-utils)\//,
            },
          ],
        },
      },
    },
  },
})

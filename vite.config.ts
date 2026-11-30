import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      output: {
        // Separate long-lived vendor code from app code for better caching.
        codeSplitting: {
          groups: [
            { name: 'react', test: /node_modules[/\\](react|react-dom|react-router|react-router-dom|scheduler)[/\\]/ },
            { name: 'motion', test: /node_modules[/\\](motion|motion-dom|motion-utils|framer-motion)[/\\]/ },
            { name: 'vendor', test: /node_modules/ },
          ],
        },
      },
    },
  },
})

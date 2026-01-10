import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    tailwindcss(),
  ],
  server: {
    headers: {
      'Cross-Origin-Opener-Policy': 'unsafe-none',
    },
    allowedHosts: [
      '8b8651414618.ngrok-free.app'  // 👈 your ngrok domain
    ],

    host: true // allows network access
  },
  hmr: {
    overlay: false
  }

})
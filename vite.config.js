import { defineConfig } from 'vite'

export default defineConfig({
  base: '/MRDB/',
  server: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    },
  },
})

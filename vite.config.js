import { defineConfig } from 'vite'

export default defineConfig({
  base: '/D--python-apptes-login-website/',
  server: {
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    },
  },
})

import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: process.env.CODEX_PREVIEW_HOST ? '0.0.0.0' : 'localhost',
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8008',
        rewrite: path => path.replace(/^\/api/, ''),
      },
    },
  },
})

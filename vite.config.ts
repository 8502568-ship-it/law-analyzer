import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') }
  },
  server: {
    proxy: {
      '/api/rada': {
        target: 'https://data.rada.gov.ua',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/rada/, '')
      }
    }
  }
})

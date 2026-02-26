import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    allowedHosts: ['10-4truckyard.com', 'www.10-4truckyard.com', '34.174.143.236'],
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      },
      '/r': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true
      }
    }
  }
})

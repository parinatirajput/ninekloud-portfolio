
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    proxy: {
      '/about': 'http://127.0.0.1:8000',
      '/projects': 'http://127.0.0.1:8000',
      '/contact': 'http://127.0.0.1:8000',
    },
  },
})


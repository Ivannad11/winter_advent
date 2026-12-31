import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  plugins: [react()],
  base: mode === 'pages' ? '/winter_advent/' : '/',
  server: {
    host: '127.0.0.1',
    port: 43123,
  },
  preview: {
    host: '127.0.0.1',
    port: 43123,
  },
}))

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { allowedHosts: ['shri-hari-ram-dham-website-6ccd36a36e21ad35.v0.build', 'sb-3flmyznrvh2m.vercel.run'] },
})

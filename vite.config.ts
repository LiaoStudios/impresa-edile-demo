import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

declare const process: { env: Record<string, string | undefined> }

// BASE_PATH: '/' su Netlify o dominio proprio, '/nome-repo/' su GitHub Pages.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react()],
  ssr: { noExternal: ['react-helmet-async'] },
  server: { port: Number(process.env.PORT) || 5190, strictPort: false },
})

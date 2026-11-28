import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// GitHub Pages serves the site from /<repo>/, so the Pages build (which sets
// GITHUB_PAGES=true) needs that base path. Local dev and Vercel stay at "/".
const base = process.env.GITHUB_PAGES === "true" ? "/Portfolio/" : "/";

export default defineConfig({
  base,
  plugins: [react(),tailwindcss()],
  server:{
    port: 3005,
    strictPort: true,

  }, preview: { 
    port:4173,
  },
})

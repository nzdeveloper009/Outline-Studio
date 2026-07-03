import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/** GitHub Pages project site needs /Outline-Studio/ — Vercel/Netlify use / */
const base = process.env.GITHUB_PAGES === 'true' ? '/Outline-Studio/' : '/'

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})

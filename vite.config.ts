import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Required for GitHub Pages project sites: https://username.github.io/Outline-Studio/
export default defineConfig({
  base: '/Outline-Studio/',
  plugins: [react(), tailwindcss()],
})

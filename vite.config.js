import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' keeps all asset paths relative, so the build works on
// GitHub Pages project URLs like /fes-module-7-react/.
export default defineConfig({
  plugins: [react()],
  base: './',
})

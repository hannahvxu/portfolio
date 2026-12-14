import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // './' makes asset paths relative, so the built site works on
  // GitHub Pages whatever the repository is called.
  base: './',
})

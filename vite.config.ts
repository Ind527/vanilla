import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [inspectAttr(), react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        about: path.resolve(__dirname, 'about.html'),
        'why-us': path.resolve(__dirname, 'why-us.html'),
        products: path.resolve(__dirname, 'products.html'),
        blogs: path.resolve(__dirname, 'blogs.html'),
        contact: path.resolve(__dirname, 'contact.html'),
      },
    },
  },
});

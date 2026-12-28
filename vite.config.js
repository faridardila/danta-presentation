import { defineConfig } from 'vite';

export default defineConfig({
  base: './',               // rutas relativas: funciona en Netlify, GitHub Pages o cualquier carpeta
  server: { open: true },   // abre el navegador al ejecutar npm run dev
  preview: { open: true }
});

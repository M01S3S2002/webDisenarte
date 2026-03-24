// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Configuración de Astro
  server: {
    host: true,
    port: 4321,
  },
  // Configuración interna de Vite
  vite: {
    plugins: [tailwindcss()],
    server: {
      allowedHosts: [
        '.trycloudflare.com', // Esto permite CUALQUIER subdominio de Cloudflare
        'motor-ext-develops-flat.trycloudflare.com' // El específico de ahora
      ],
      host: true,
      strictPort: false,
    }
  }
});
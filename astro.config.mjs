import { defineConfig, envField } from 'astro/config';
import { fileURLToPath } from 'node:url';
import tailwind from "@astrojs/tailwind";
import preact from "@astrojs/preact";

import vercel from "@astrojs/vercel";

const googleForm = process.env.PUBLIC_GOOGLE_FORM_URL || 'https://forms.gle/QCCk892dLgmVCNKr5';

// https://astro.build/config
export default defineConfig({
  redirects: {
    '/cultos/hora-santa-joven': {
      destination: '/cultos/tercer-domingo#hora-santa-joven',
      status: 301,
    },
    '/en/cultos/hora-santa-joven': {
      destination: '/en/cultos/tercer-domingo#hora-santa-joven',
      status: 301,
    },
    '/cultos/difuntos': {
      destination: '/cultos/tercer-domingo#difuntos',
      status: 301,
    },
    '/en/cultos/difuntos': {
      destination: '/en/cultos/tercer-domingo#difuntos',
      status: 301,
    },
    '/santo-entierro/itinerario': {
      destination: '/santo-entierro/viernes-santo#horario',
      status: 301,
    },
    '/en/santo-entierro/itinerario': {
      destination: '/en/santo-entierro/viernes-santo#horario',
      status: 301,
    },
    '/santo-entierro/cortejo': {
      destination: '/santo-entierro/viernes-santo#cortejo',
      status: 301,
    },
    '/en/santo-entierro/cortejo': {
      destination: '/en/santo-entierro/viernes-santo#cortejo',
      status: 301,
    },
    '/santo-entierro/costaleros': {
      destination: '/santo-entierro/viernes-santo#portadores',
      status: 301,
    },
    '/en/santo-entierro/costaleros': {
      destination: '/en/santo-entierro/viernes-santo#portadores',
      status: 301,
    },
    '/formulario': {
      destination: googleForm,
      status: 302,
    },
    '/en/formulario': {
      destination: googleForm,
      status: 302,
    },
    '/eventos/ciclo-conferencias': {
      destination: '/cofradia/historia/aniversarios/lxxv-cristo-yacente/conferencias-2024',
      status: 301,
    },
    '/en/eventos/ciclo-conferencias': {
      destination: '/en/cofradia/historia/aniversarios/lxxv-cristo-yacente/conferencias-2024',
      status: 301,
    },
  },
  // Solo en desarrollo: permite abrir la web desde un túnel de Cloudflare (cloudflared).
  server: {
    allowedHosts: ['.trycloudflare.com'],
  },
  integrations: [tailwind(), preact()],
  vite: {
    server: {
      // Túneles de Cloudflare (cloudflared) para previsualizar el dev server desde fuera
      allowedHosts: ['.trycloudflare.com'],
    },
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
  env: {
    schema: {
      SHOW_LXXV_ANIVERSARIO: envField.boolean({ context: "server", access: "public", default: false }),
      // Contraseña del generador de publicaciones de Instagram (/theme-r/instagram). Solo servidor.
      INSTAGRAM_PASSWORD: envField.string({ context: "server", access: "secret", optional: true }),
    },
  },
  output: "server",
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  })
});

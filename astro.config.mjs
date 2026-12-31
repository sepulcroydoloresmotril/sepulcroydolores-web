import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import tailwind from "@astrojs/tailwind";
import preact from "@astrojs/preact";

import vercel from "@astrojs/vercel/serverless";

const googleForm = process.env.PUBLIC_GOOGLE_FORM_URL || 'https://forms.gle/QCCk892dLgmVCNKr5';

// https://astro.build/config
export default defineConfig({
  redirects: {
    '/formulario': {
      destination: googleForm,
      status: 302,
    },
  },
  // Solo en desarrollo: permite abrir la web desde un túnel de Cloudflare (cloudflared).
  server: {
    allowedHosts: ['.trycloudflare.com'],
  },
  integrations: [tailwind(), preact()],
  vite: {
    resolve: {
      alias: {
        "@": fileURLToPath(new URL("./src", import.meta.url)),
      },
    },
  },
  output: "server",
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  })
});

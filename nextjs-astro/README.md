This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Donativos en pruebas

- Usa `.env.example` como referencia para `.env.local`. Genera tres secretos independientes para `DONATIONS_DATA_KEY` (32 bytes en hexadecimal), `DONATIONS_ADMIN_TOKEN` y `DONATIONS_ADMIN_SESSION_SECRET`. Para SQLite local, crea el directorio `.donations/`. Una preview en Vercel requiere una base libSQL persistente en lugar de un archivo local.
- Configura una clave restringida del entorno de pruebas de Stripe y su secreto de webhook. Los productos de este entorno son `prod_U08wdB9PEifGC3` (manto), `cofradia_donativo_general` y `cofradia_donativo_periodico`. Los precios periódicos sugeridos se resuelven por las claves de búsqueda de `src/lib/donations/catalog.ts`. El importe libre usa el mismo producto periódico y la frecuencia elegida.
- Envía los eventos de Stripe a `/api/donativos/webhook`. Selecciona `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`, `invoice.paid`, `invoice.payment_failed`, `customer.subscription.updated`, `customer.subscription.deleted`, `charge.refunded`, `refund.created` y `refund.updated`. En local puedes reenviarlos con Stripe CLI a esa ruta. Introduce el secreto del endpoint que realmente reenvía los eventos.
- Abre `/obra-social/colabora` para donar y `/tesoreria` para gestionar la campaña y los certificados. La página privada agrupa por identificación fiscal y ejercicio a partir de pagos confirmados, con devoluciones descontadas. Tesorería puede completar los datos pendientes y registrar aportaciones externas antes de generar los certificados.
- Desde Tesorería se puede descargar el PDF, abrirlo para imprimir o pulsar **Enviar**. En pruebas, **Enviar** guarda un registro cifrado de la simulación sin entregar un correo. Usa datos ficticios. El modo de cobro real y la emisión de certificados definitivos se habilitan por separado después de verificar la cuenta, los datos de la entidad y el proveedor de correo.
- Verificación local: `pnpm typecheck`, `pnpm lint`, `pnpm build` y `node --test tests/donations-*.test.mjs`.

import type { NextConfig } from "next";
import { DEVICE_SIZES, IMAGE_SIZES } from "./src/lib/imageSizes";

/**
 * Equivalente a astro.config.mjs de la web original (Astro 5 SSR).
 * Ver MIGRATION.md para las decisiones (env, redirects, vista de transiciones...).
 */

const googleForm = process.env.PUBLIC_GOOGLE_FORM_URL || "https://forms.gle/QCCk892dLgmVCNKr5";

/** Pares [origen, destino] de los redirects 301 (cada uno con su versión /en). */
const permanentRedirects: Array<[string, string]> = [
	["/cultos/hora-santa-joven", "/cultos/tercer-domingo#hora-santa-joven"],
	["/cultos/difuntos", "/cultos/tercer-domingo#difuntos"],
	["/santo-entierro/itinerario", "/santo-entierro/viernes-santo#horario"],
	["/santo-entierro/cortejo", "/santo-entierro/viernes-santo#cortejo"],
	["/santo-entierro/costaleros", "/santo-entierro/viernes-santo#portadores"],
	["/eventos/ciclo-conferencias", "/cofradia/historia/aniversarios/lxxv-cristo-yacente/conferencias-2024"],
];

/**
 * Variables PUBLIC_* de la web original: se conservan con su nombre (así no hay que renombrarlas en Vercel)
 * y `env` las incrusta en el código (servidor y cliente) en tiempo de build. Solo se incluyen las definidas.
 * SHOW_LXXV_ANIVERSARIO NO va aquí: se lee del entorno en el servidor (src/lib/lxxv.ts).
 */
const publicEnvNames = [
	"PUBLIC_SITE_URL",
	"PUBLIC_GOOGLE_FORM_URL",
	"PUBLIC_FACEBOOK_URL",
	"PUBLIC_INSTAGRAM_URL",
	"PUBLIC_FACEBOOK_JOVEN_URL",
	"PUBLIC_INSTAGRAM_JOVEN_URL",
] as const;

const env: Record<string, string> = {};
for (const name of publicEnvNames) {
	const value = process.env[name];
	if (value !== undefined) env[name] = value;
}

const nextConfig: NextConfig = {
	env,
	// Necesario para app/global-not-found.tsx (404 de URLs inexistentes con varios root layouts).
	experimental: { globalNotFound: true },
	// Túneles de Cloudflare (cloudflared) para previsualizar el dev server desde fuera.
	allowedDevOrigins: ["*.trycloudflare.com"],
	images: {
		// Astro <Picture formats={["avif","webp"]}> y quality={82}: Next 16 exige declarar las calidades permitidas.
		formats: ["image/avif", "image/webp"],
		qualities: [75, 82],
		deviceSizes: DEVICE_SIZES,
		imageSizes: IMAGE_SIZES,
	},
	turbopack: {
		rules: {
			"*.css": {
				loaders: ["@tailwindcss/turbopack"],
				as: "*.css",
			},
		},
	},
	async redirects() {
		return [
			...permanentRedirects.flatMap(([source, destination]) => [
				{ source, destination, statusCode: 301 as const },
				{ source: `/en${source}`, destination: `/en${destination}`, statusCode: 301 as const },
			]),
			{ source: "/formulario", destination: googleForm, statusCode: 302 as const },
			{ source: "/en/formulario", destination: googleForm, statusCode: 302 as const },
		];
	},
	async headers() {
		return [
			{
				// Fuentes copiadas de fontsource: nombres estables, contenido inmutable.
				source: "/fonts/:path*",
				headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
			},
		];
	},
};

export default nextConfig;

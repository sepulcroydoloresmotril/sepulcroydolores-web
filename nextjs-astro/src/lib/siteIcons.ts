import type { Metadata } from "next";

/** Favicon que sigue el tema del navegador/sistema (igual que Layout.astro). */
export const siteIcons: NonNullable<Metadata["icons"]> = {
	icon: [
		{ url: "/img/identidad/favicon-light.webp", type: "image/webp", sizes: "64x64", media: "(prefers-color-scheme: light)" },
		{ url: "/img/identidad/favicon-dark.webp", type: "image/webp", sizes: "64x64", media: "(prefers-color-scheme: dark)" },
	],
};

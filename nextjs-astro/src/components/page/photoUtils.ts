import type { StaticImageData } from "next/image";
import { ALLOWED_WIDTHS } from "@/lib/imageSizes";

export function isSvg(src: StaticImageData): boolean {
	return /\.svg($|\?)/.test(src.src);
}

/**
 * Versión grande para el visor (equivale a `getImage({ width: min(width, 1920), format: "webp" })`):
 * nunca más que la resolución real, ajustada al ancho permitido más cercano por encima.
 * El SVG se sirve tal cual.
 */
export function largeSrc(src: StaticImageData): string {
	if (isSvg(src)) return src.src;
	const target = Math.min(src.width, 1920);
	const w = ALLOWED_WIDTHS.find((size) => size >= target) ?? 1920;
	return `/_next/image?url=${encodeURIComponent(src.src)}&w=${w}&q=75`;
}

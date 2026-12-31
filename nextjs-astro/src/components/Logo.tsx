import type { ImgHTMLAttributes } from "react";
import { branding } from "@/data/siteImages";

interface Props extends ImgHTMLAttributes<HTMLImageElement> {
	isDark?: boolean;
}

export default function Logo({ className = "", isDark = false, ...props }: Props) {
	const logo = isDark ? branding.dark : branding.light;
	return (
		<picture>
			<source srcSet={logo.src} type="image/webp" />
			{/* eslint-disable-next-line @next/next/no-img-element -- réplica exacta de <picture><img> de Logo.astro. */}
			<img {...props} className={`max-w-full aspect-square ${className}`} srcSet={logo.src} src={logo.src} alt="Escudo de la Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores" />
		</picture>
	);
}

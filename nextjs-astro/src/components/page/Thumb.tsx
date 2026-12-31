import Image from "next/image";
import type { ImageEntry } from "@/data/images";
import { isSvg as isSvgSrc } from "./photoUtils";

/** Miniatura de las galerías (`<img>` para SVG, `<picture>` con next/image para el resto). Servidor. */
export default function Thumb({ entry, alt }: { entry: ImageEntry; alt: string }) {
	if (isSvgSrc(entry.src)) {
		// eslint-disable-next-line @next/next/no-img-element
		return <img src={entry.src.src} alt={alt} loading="lazy" className="block h-auto w-full" />;
	}
	return (
		<picture className="block">
			<Image
				src={entry.src}
				alt={alt}
				sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw"
				loading="lazy"
				decoding="async"
				className="block h-auto w-full transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.03]"
			/>
		</picture>
	);
}

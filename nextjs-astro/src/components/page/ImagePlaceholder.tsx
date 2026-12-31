import { branding } from "@/data/siteImages";
import { cx } from "@/lib/cx";
import s from "./ImagePlaceholder.module.css";
/**
 * Hueco para una foto que falta (tarjetas, miniaturas): fondo gris con el escudo
 * delineado como marca de agua, el mismo recurso que las cabeceras sin foto.
 * El tamaño lo da `class` (alto o proporción); el escudo ocupa un 78 % del alto.
 */
interface Props {
	class?: string;
}

export default function ImagePlaceholder({ class: className = "" }: Props) {
	return (
		<div className={cx(s["image-placeholder"], "grid place-items-center overflow-hidden bg-surface-2", className)} aria-hidden="true">
			{/* eslint-disable-next-line @next/next/no-img-element */}
			<img src={branding.contorno.src} alt="" width="640" height="640" loading="lazy" decoding="async" />
		</div>
	);
}

import GaleriaIndex, { galeriaMetadata } from "@/views/actualidad/galeria";

export function generateMetadata() {
	return galeriaMetadata("es");
}

export default function Page() {
	return <GaleriaIndex locale="es" />;
}

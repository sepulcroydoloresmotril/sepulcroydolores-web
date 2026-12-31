import GaleriaIndex, { galeriaMetadata } from "@/views/actualidad/galeria";

export function generateMetadata() {
	return galeriaMetadata("en");
}

export default function Page() {
	return <GaleriaIndex locale="en" />;
}

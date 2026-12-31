import ActualidadIndex, { actualidadMetadata } from "@/views/actualidad";

export const dynamic = "force-dynamic";

export function generateMetadata() {
	return actualidadMetadata("es");
}

export default function Page() {
	return <ActualidadIndex locale="es" />;
}

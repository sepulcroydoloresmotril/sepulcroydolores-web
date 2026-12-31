import type { Metadata } from "next";
import StabatMater, { metadata } from "@/views/cultos/stabat-mater";

export function generateMetadata(): Metadata {
	return metadata("es");
}

export default function Page() {
	return <StabatMater locale="es" />;
}

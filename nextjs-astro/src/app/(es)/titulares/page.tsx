import type { Metadata } from "next";
import TitularesIndex, { metadata } from "@/views/titulares/index";

export function generateMetadata(): Metadata {
	return metadata("es");
}

export default function Page() {
	return <TitularesIndex locale="es" />;
}

import type { Metadata } from "next";
import CristoYacente, { metadata } from "@/views/titulares/cristo-yacente";

export function generateMetadata(): Metadata {
	return metadata("es");
}

export default function Page() {
	return <CristoYacente locale="es" />;
}

import type { Metadata } from "next";
import Conferencias2024, { conferenciasMetadata } from "@/views/cofradia/historia/conferencias-2024";

export function generateMetadata(): Metadata {
	return conferenciasMetadata("es");
}

export default function Page() {
	return <Conferencias2024 locale="es" />;
}

import type { Metadata } from "next";
import HistoriaIndex, { historiaMetadata } from "@/views/cofradia/historia/index";

export function generateMetadata(): Metadata {
	return historiaMetadata("es");
}

export default function Page() {
	return <HistoriaIndex locale="es" />;
}

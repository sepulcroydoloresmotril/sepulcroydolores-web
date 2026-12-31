import type { Metadata } from "next";
import Cronologia, { cronologiaMetadata } from "@/views/cofradia/historia/cronologia";

export function generateMetadata(): Metadata {
	return cronologiaMetadata("es");
}

export default function Page() {
	return <Cronologia locale="es" />;
}

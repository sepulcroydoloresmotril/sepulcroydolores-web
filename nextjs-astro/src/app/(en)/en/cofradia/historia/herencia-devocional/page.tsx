import type { Metadata } from "next";
import HerenciaDevocional, { herenciaMetadata } from "@/views/cofradia/historia/herencia-devocional";

export function generateMetadata(): Metadata {
	return herenciaMetadata("en");
}

export default function Page() {
	return <HerenciaDevocional locale="en" />;
}

import type { Metadata } from "next";
import CorpusChristi, { metadata } from "@/views/cultos/corpus-christi";

export function generateMetadata(): Metadata {
	return metadata("es");
}

export default function Page() {
	return <CorpusChristi locale="es" />;
}

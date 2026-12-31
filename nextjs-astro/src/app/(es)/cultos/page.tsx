import type { Metadata } from "next";
import Cultos, { metadata } from "@/views/cultos/index";

export function generateMetadata(): Metadata {
	return metadata("es");
}

export default function Page() {
	return <Cultos locale="es" />;
}

import type { Metadata } from "next";
import TercerDomingo, { metadata } from "@/views/cultos/tercer-domingo";

export function generateMetadata(): Metadata {
	return metadata("es");
}

export default function Page() {
	return <TercerDomingo locale="es" />;
}

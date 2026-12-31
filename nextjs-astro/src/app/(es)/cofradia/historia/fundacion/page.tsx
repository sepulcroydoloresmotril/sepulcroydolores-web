import type { Metadata } from "next";
import Fundacion, { fundacionMetadata } from "@/views/cofradia/historia/fundacion";

export function generateMetadata(): Metadata {
	return fundacionMetadata("es");
}

export default function Page() {
	return <Fundacion locale="es" />;
}

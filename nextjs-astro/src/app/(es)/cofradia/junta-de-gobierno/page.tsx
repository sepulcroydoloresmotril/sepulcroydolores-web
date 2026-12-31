import type { Metadata } from "next";
import View, { pageMetadata } from "@/views/cofradia/junta-de-gobierno";

export function generateMetadata(): Metadata {
	return pageMetadata("es");
}

export default function Page() {
	return <View locale="es" />;
}

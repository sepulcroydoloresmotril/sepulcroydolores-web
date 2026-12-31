import type { Metadata } from "next";
import View, { pageMetadata } from "@/views/cofradia/antigua-capilla-dolores";

export function generateMetadata(): Metadata {
	return pageMetadata("es");
}

export default function Page() {
	return <View locale="es" />;
}

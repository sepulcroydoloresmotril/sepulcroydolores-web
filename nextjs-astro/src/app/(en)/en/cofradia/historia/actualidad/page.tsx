import type { Metadata } from "next";
import Actualidad, { actualidadMetadata } from "@/views/cofradia/historia/actualidad";

export function generateMetadata(): Metadata {
	return actualidadMetadata("en");
}

export default function Page() {
	return <Actualidad locale="en" />;
}

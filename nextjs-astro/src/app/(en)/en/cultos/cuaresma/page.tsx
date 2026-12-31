import type { Metadata } from "next";
import Cuaresma, { metadata } from "@/views/cultos/cuaresma";

export function generateMetadata(): Metadata {
	return metadata("en");
}

export default function Page() {
	return <Cuaresma locale="en" />;
}

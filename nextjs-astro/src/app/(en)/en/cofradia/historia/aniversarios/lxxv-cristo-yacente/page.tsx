import type { Metadata } from "next";
import LxxvCristoYacente, { yacenteMetadata } from "@/views/cofradia/historia/lxxv-cristo-yacente";

export function generateMetadata(): Metadata {
	return yacenteMetadata("en");
}

export default function Page() {
	return <LxxvCristoYacente locale="en" />;
}

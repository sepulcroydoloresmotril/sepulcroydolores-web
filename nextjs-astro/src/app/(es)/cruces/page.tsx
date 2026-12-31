import type { Metadata } from "next";
import { buildMetadata } from "@/lib/metadata";
import CrucesPage, { crucesMeta } from "@/views/cruces/cruces";

export function generateMetadata(): Metadata {
	return buildMetadata({ ...crucesMeta, path: "/cruces", locale: "es" });
}

export default function Page() {
	return <CrucesPage />;
}

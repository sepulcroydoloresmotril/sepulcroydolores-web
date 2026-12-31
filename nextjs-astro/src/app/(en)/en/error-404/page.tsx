import type { Metadata } from "next";
import { headers } from "next/headers";
import { getTranslations } from "@/lib/i18n";
import NotFoundView from "@/views/not-found/not-found";

const copy = getTranslations("en").notFound;

export const metadata: Metadata = {
	title: copy.metaTitle,
	description: copy.metaDescription,
	robots: { index: false, follow: false },
};

/**
 * Destino interno de los 404 de src/proxy.ts (ver el comentario allí). El status 404 lo pone el proxy.
 * Por ser dinámica (lee headers) no se prerenderiza.
 */
export default async function Page() {
	const requestedPath = (await headers()).get("x-requested-path") ?? undefined;
	return <NotFoundView locale="en" requestedPath={requestedPath} />;
}

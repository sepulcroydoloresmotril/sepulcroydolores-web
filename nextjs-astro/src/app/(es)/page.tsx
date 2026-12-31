import type { Metadata } from "next";
import { getTranslations } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import Home from "@/views/home/home";

const t = getTranslations("es");

export function generateMetadata(): Metadata {
	return buildMetadata({ ...t.home.meta, image: "/img/social/portada.webp", path: "/", locale: "es" });
}

export default function Page() {
	return <Home locale="es" />;
}

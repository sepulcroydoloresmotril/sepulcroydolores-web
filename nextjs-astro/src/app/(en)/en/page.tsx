import type { Metadata } from "next";
import { getTranslations } from "@/lib/i18n";
import { buildMetadata } from "@/lib/metadata";
import Home from "@/views/home/home";

const t = getTranslations("en");

export function generateMetadata(): Metadata {
	return buildMetadata({ ...t.home.meta, image: "/img/social/portada.webp", path: "/", locale: "en" });
}

export default function Page() {
	return <Home locale="en" />;
}

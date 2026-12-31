import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../../globals.css";
import RootLayout from "@/components/layout/RootLayout";
import { siteIcons } from "@/lib/siteIcons";

export const metadata: Metadata = { icons: siteIcons };
// Astro: <meta name="viewport" content="width=device-width" />
export const viewport: Viewport = { width: "device-width", initialScale: undefined };

export default function EnglishLayout({ children }: { children: ReactNode }) {
	return <RootLayout locale="en">{children}</RootLayout>;
}

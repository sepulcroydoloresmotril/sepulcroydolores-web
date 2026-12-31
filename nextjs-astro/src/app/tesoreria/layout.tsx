import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import styles from "./treasury.module.css";

const garamond = localFont({
  src: "../../../public/fonts/eb-garamond-latin-wght-normal.woff2",
  display: "swap",
  variable: "--font-garamond",
  weight: "400 700",
});

export const metadata: Metadata = {
  title: "Tesorería · Área privada",
  robots: { index: false, follow: false, noarchive: true },
};

export default function TreasuryLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="es">
      <body className={styles.body + " " + garamond.variable}>{children}</body>
    </html>
  );
}

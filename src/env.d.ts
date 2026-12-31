/// <reference path="../.astro/types.d.ts" />
/// <reference types="astro/client" />

declare module '@fontsource/lato';
declare module '@fontsource-variable/eb-garamond';

declare namespace App {
	interface Locals {
		/** Diseño de la petición: "rompedor" bajo /theme-r/ (ver src/lib/theme.ts). */
		theme?: "rompedor";
	}
}

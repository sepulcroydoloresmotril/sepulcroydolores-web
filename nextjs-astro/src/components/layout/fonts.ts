// Fuentes de fontsource copiadas a public/fonts (ver MIGRATION.md) con los mismos @font-face que Layout.astro.
export const garamondLatin = "/fonts/eb-garamond-latin-wght-normal.woff2";
export const garamondLatinExt = "/fonts/eb-garamond-latin-ext-wght-normal.woff2";
export const latoLatin = "/fonts/lato-latin-400-normal.woff2";
export const latoLatinExt = "/fonts/lato-latin-ext-400-normal.woff2";

// Rangos de fontsource (latin y latin-ext).
const LATIN =
	"U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
const LATIN_EXT =
	"U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF";

const faces: Array<[string, string, string, string, string]> = [
	[`'EB Garamond Variable'`, garamondLatinExt, `format('woff2-variations')`, "400 800", LATIN_EXT],
	[`'EB Garamond Variable'`, garamondLatin, `format('woff2-variations')`, "400 800", LATIN],
	[`'Lato'`, latoLatinExt, `format('woff2')`, "400", LATIN_EXT],
	[`'Lato'`, latoLatin, `format('woff2')`, "400", LATIN],
];

export const fontFacesCss = faces
	.map(
		([family, url, format, weight, range]) =>
			`@font-face{font-family:${family};font-style:normal;font-display:swap;font-weight:${weight};src:url(${url}) ${format};unicode-range:${range}}`,
	)
	.join("");

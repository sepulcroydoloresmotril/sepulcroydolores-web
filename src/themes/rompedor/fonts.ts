/** Tipografías del theme Rompedor, servidas desde la propia web. */
import display700 from "@fontsource/big-shoulders-display/files/big-shoulders-display-latin-700-normal.woff2?url";
import display900 from "@fontsource/big-shoulders-display/files/big-shoulders-display-latin-900-normal.woff2?url";
import plex400 from "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-normal.woff2?url";
import plex400i from "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-400-italic.woff2?url";
import plex500 from "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-500-normal.woff2?url";
import plex700 from "@fontsource/ibm-plex-sans/files/ibm-plex-sans-latin-700-normal.woff2?url";

const face = (family: string, url: string, weight: number, style = "normal") =>
	`@font-face{font-family:'${family}';font-style:${style};font-display:swap;font-weight:${weight};src:url(${url}) format('woff2')}`;

export const rompedorFonts = [
	face("Big Shoulders Display", display700, 700),
	face("Big Shoulders Display", display900, 900),
	face("IBM Plex Sans", plex400, 400),
	face("IBM Plex Sans", plex400i, 400, "italic"),
	face("IBM Plex Sans", plex500, 500),
	face("IBM Plex Sans", plex700, 700),
].join("");

export const rompedorPreloads = [display900, plex400];

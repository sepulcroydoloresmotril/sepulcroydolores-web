import type { StaticImageData } from "next/image";

import historica from "../assets/images/historia/archivo/yacente-fotografia-antigua.webp";
import procesion from "../assets/images/santo-entierro/procesion-sepulcro.webp";
import conference1 from "../assets/images/actualidad/conferencias/conferencias-2024-1.webp";
import conference2 from "../assets/images/actualidad/conferencias/conferencias-2024-2.webp";
import conference3 from "../assets/images/actualidad/conferencias/conferencias-2024-3.webp";
import david from "../assets/images/actualidad/conferencias/ponentes/david.webp";
import domingo from "../assets/images/actualidad/conferencias/ponentes/domingo.webp";
import jose_gabriel from "../assets/images/actualidad/conferencias/ponentes/jose_gabriel.webp";
import navDark from "../assets/images/identidad/escudo-nav-dark.webp";
import navLight from "../assets/images/identidad/escudo-nav-light.webp";
import blanco from "../assets/images/identidad/escudo_blanco_nombre.webp";
import contorno from "../assets/images/identidad/escudo_contorno_nombre.webp";
import dark from "../assets/images/identidad/escudo_dark.webp";
import light from "../assets/images/identidad/escudo_light.webp";
import cultura from "../assets/images/identidad/instituciones/area_cultura_motril.webp";
import ayuntamiento from "../assets/images/identidad/instituciones/ayto_motril.webp";

export { default as cristoRostro } from "../assets/images/titulares/cristo-yacente/cristo-yacente-rostro.webp";

/** Recursos de interfaz y de portada. Las imágenes editoriales están en images.ts. */
export const homePhotos = { historica, procesion };
export const branding = { navDark, navLight, blanco, contorno, dark, light };
export const institutionLogos = { cultura, ayuntamiento };

/** Las claves coinciden con los identificadores de las traducciones de conferencias. */
export const conferencePhotos: Record<string, StaticImageData> = { conference1, conference2, conference3 };
export const speakerPhotos: Record<string, StaticImageData> = { david, domingo, jose_gabriel };

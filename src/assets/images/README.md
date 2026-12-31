# Imágenes de la web

El catálogo con imports, textos alternativos, créditos y encuadres está en
`src/data/images.ts`. Sus claves se mantienen aunque cambie la ubicación del archivo.
Los imports de portada, ponentes y recursos de interfaz están en `src/data/siteImages.ts`.

- `identidad/`: escudos, cruz y logotipos.
- `historia/`: archivo histórico, Belluga, Escolano y escultores.
- `cofradia/sede-canonica/`: iglesia y capilla.
- `titulares/`: Cristo Yacente, Virgen de los Dolores, Caridad y Santísimo Sacramento.
- `cultos/`: Corpus Christi, Cuaresma, Stabat Mater, tercer domingo y septiembre.
- `patrimonio/`: pasos, retablos y partituras.
- `santo-entierro/carteles/`: carteles y su presentación.
- `actualidad/conferencias/`: fotografías de conferencias.

Las imágenes raster del catálogo se sirven en WebP. Las nuevas conversiones usan
libwebp mediante Sharp: calidad 82, esfuerzo 6 y calidad de alfa 100, sin reducir
resolución y aplicando la orientación EXIF antes de eliminar los metadatos. Los SVG
se conservan como vectores; las WebP del archivo se trasladan sin recodificarlas.

`public/img/` contiene únicamente los recursos con URL pública directa:
los favicons `identidad/favicon-light.webp` y `identidad/favicon-dark.webp`
(64 × 64 px, derivados de `identidad/escudo_light.webp` y `identidad/escudo_dark.webp`
en assets) y las imágenes para redes en `social/`. El navegador elige el favicon
según `prefers-color-scheme`.
Las fotos, ponentes, escudos de interfaz y logotipos institucionales se importan
desde estas carpetas de assets. Las fotos usan `astro:assets` y los pequeños
recursos de interfaz emplean la URL generada por el import. No se mantienen
copias JPG/PNG alternativas de las imágenes que ya se sirven en WebP.

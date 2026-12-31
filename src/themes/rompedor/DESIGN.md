---
name: Rompedor
description: "Theme alternativo de la web de la cofradía, servido bajo /theme-r/: letra gigante, campos enteros de perla, negro y rojo."
colors:
  bg: "rgb(242 239 234)"
  ink: "rgb(14 14 14)"
  mute: "rgb(74 70 67)"
  red: "rgb(153 27 30)"
  red-text: "rgb(153 27 30)"
  on-red: "rgb(242 239 234)"
  panel: "rgb(14 14 14)"
  on-panel: "rgb(242 239 234)"
  panel-mute: "rgb(184 178 170)"
  panel-red: "rgb(242 84 90)"
  panel-giant: "rgb(190 42 47)"
  line: "rgb(188 182 173)"
  bg-dark: "rgb(10 10 10)"
  ink-dark: "rgb(242 239 234)"
  mute-dark: "rgb(169 163 156)"
  red-dark: "rgb(179 38 43)"
  red-text-dark: "rgb(242 84 90)"
  on-red-dark: "rgb(242 239 234)"
  panel-dark: "rgb(242 239 234)"
  on-panel-dark: "rgb(10 10 10)"
  panel-mute-dark: "rgb(74 70 67)"
  panel-red-dark: "rgb(153 27 30)"
  panel-giant-dark: "rgb(152 27 29)"
  line-dark: "rgb(68 66 63)"
typography:
  giant: {fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif", fontSize: "min(calc(var(--d) * 1vw), 20.625rem)", fontWeight: 900, lineHeight: 0.78, letterSpacing: "-0.01em"}
  headline: {fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif", fontSize: "clamp(2.75rem, 4.45vw, 4rem)", fontWeight: 900, lineHeight: 0.96, letterSpacing: "0"}
  title: {fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif", fontSize: "clamp(1.75rem, 2.4vw, 2.25rem)", fontWeight: 900, lineHeight: 1, letterSpacing: "0"}
  row: {fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif", fontSize: "clamp(2.5rem, 6.4vw, 6rem)", fontWeight: 900, lineHeight: 1}
  label: {fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif", fontSize: "1.375rem", fontWeight: 700, letterSpacing: "0.04em"}
  lead: {fontFamily: "IBM Plex Sans, system-ui, sans-serif", fontSize: "clamp(1.5rem, 2.4vw, 2.125rem)", fontWeight: 500, lineHeight: 1.25}
  reading: {fontFamily: "IBM Plex Sans, system-ui, sans-serif", fontSize: "1.1875rem", fontWeight: 400, lineHeight: 1.55}
  body: {fontFamily: "IBM Plex Sans, system-ui, sans-serif", fontSize: "1.0625rem", fontWeight: 400, lineHeight: 1.6}
rounded:
  none: "0"
spacing:
  gutter: "clamp(1.25rem, 2.25vw, 2.5rem)"
  header: "4rem"
  section: "4.5rem"
components:
  button:
    backgroundColor: "{colors.red}"
    textColor: "{colors.on-red}"
    rounded: "{rounded.none}"
    padding: "0 1.1rem"
    height: "2.75rem"
  button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.bg}"
  button-big:
    padding: "0 1.75rem"
    height: "3.75rem"
  panel:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.on-panel}"
    padding: "4.5rem {spacing.gutter}"
---

# Design System: Rompedor

## Overview

**Creative North Star: "El nombre es el monumento"**

La letra ocupa el espacio que en otras webs de hermandades ocupa el ornamento. Titulares condensados en mayúsculas llenan el ancho de la pantalla, en rojo o rellenos con una foto de la cofradía. Alrededor solo hay perla, negro y rojo en campos enteros, filetes gruesos y esquinas rectas.

Este documento describe únicamente el theme de `src/themes/rompedor/`. La web pública actual tiene otro diseño y no se rige por estas reglas. La fuente de verdad es `rompedor.css`; si este texto y el código discrepan, manda el código.

**Aislamiento.** El theme es la misma web bajo el prefijo `/theme-r/`:
- `src/middleware.ts` quita el prefijo, marca `Astro.locals.theme = "rompedor"` y sirve la página de siempre, con las mismas restricciones (LXXV y páginas ocultas). `src/lib/theme.ts` pone el prefijo a los enlaces internos del HTML ya generado; las páginas no lo conocen. No se prefijan archivos, anclas, enlaces externos ni `/formulario`.
- `Layout.astro` añade la clase `theme-r` a `<html>` y enlaza `rompedor.css` (con `?url`) y las fuentes solo en esas páginas. Los selectores empiezan por `.theme-r` o usan clases `r-`; los componentes compartidos eligen versión con `Astro.locals.theme`.
- Las páginas del theme llevan `noindex, nofollow` (meta y cabecera HTTP) y canonical a la página sin prefijo.
- Textos propios en `texts.ts` (es y en); el resto sale de `src/locales`, como en la web actual.

## Colors

Tres materiales: perla, negro y rojo de la cofradía. El modo oscuro los intercambia; no añade otros. Los nombres del frontmatter con `-dark` son los valores que toma la misma variable en `html.theme-r.dark`. El HTML llega en oscuro y se respeta la elección guardada del visitante.

### Primary
- **Rojo** (`--red`): campos enteros (cinta, historia, cierre), botones y primera línea del titular. Nunca para texto de lectura en oscuro.
- **Letra grande y signos** (títulos de fila abierta, días, flechas, +/−): siempre `--red`. En oscuro, #B3262B da 3,04:1, suficiente en AA para texto grande y gráficos.
- **Rojo de texto** (`--red-text`): solo texto pequeño o sobre foto: menú, enlaces, etiquetas, fecha de la cabecera de detalle y foco. En claro coincide con el rojo; en oscuro se aclara.

### Neutral
- **Fondo y tinta** (`--bg`, `--ink`): página, texto y filetes gruesos.
- **Texto secundario** (`--mute`): descripciones, migas y pie.
- **Panel invertido** (`--panel`, `--on-panel`, `--panel-mute`, `--panel-red`): negro en claro, perla en oscuro, con su propio secundario y su propio rojo.
- **Líneas finas** (`--line`): ficha, noticias y agenda. Es una terna RGB: se usa como `rgb(var(--line))`.

Las variables `--brand-*`, `--surface*`, `--line*` y `--muted` adaptan las clases de Tailwind de los componentes compartidos. En piezas propias se usan las de la lista anterior. El dorado (`--brand-gold`) solo existe por esa compatibilidad: no forma parte del lenguaje del theme.

### Named Rules
**Regla de los fondos alternos.** Dos secciones de color seguidas nunca comparten fondo. Portada: perla, rojo (cinta), perla (Dolores), panel (cuenta atrás), perla (Sepulcro), rojo (historia), panel (identidad), perla (misión), rojo (cierre), perla (pie). En las páginas interiores, cada apartado forma un capítulo con las fotos que lo siguen y alterna entre `--bg` y `--bg-alt` (`chapters.ts`), empezando por el segundo tono tras la cabecera. No hay líneas entre capítulos. En oscuro, sobre `--bg-alt` el rojo de la letra grande sube a rgb(194 43 48) para conservar el 3:1.

**Regla del panel.** Dentro de un bloque invertido solo se usan `--on-panel`, `--panel-mute` y `--panel-red`; `--ink`, `--mute` o `--red-text` perderían el contraste. En el bloque rojo, texto y foco van en `--on-red`.

## Typography

**Display:** Big Shoulders Display (700 y 900), siempre en mayúsculas. **Lectura:** IBM Plex Sans (400, 400 cursiva, 500 y 700). Se sirven desde la propia web (`fonts.ts`, subconjunto latino, `font-display: swap`); se precargan la display 900 y la Plex 400.

### Hierarchy
- **Gigante** (`.r-giant`, 900): titular de portada y de secciones. Interlínea de .78 en la línea roja y .82 en la rellena: las líneas se pisan a propósito.
- **Palabra vertical** (`.r-vertical`, 900, `clamp(5rem, 13vw, 13.125rem)`): Dolores, Sepulcro y páginas de detalle.
- **Cifra** (900): cuenta atrás, `clamp(11.25rem, 30vw, 28.75rem)`; 404, `clamp(12rem, 42vw, 40rem)`.
- **Perfilada** (900, contorno `clamp(1.25px, .14vw, 2px)`): años, filas de panel y palabra del desplegable.
- **Fila** (900): títulos del listado que se abre.
- **Apartado** (h2) y **subapartado** (h3), 900. Los títulos con más de 26 caracteres o una palabra de más de 8 reciben `data-long` (`markLongHeadings`) y bajan de cuerpo: `clamp(2.25rem, 3.4vw, 3rem)`, o 2.5rem en la columna estrecha.
- **Etiqueta** (700, espaciado de .03 a .06em): botones, menús, migas, fechas y tiras. Entre 1.125rem y 1.5rem en uso normal.
- **Entradilla** (Plex 500, máximo 34ch), **lectura** (máximo 68ch) y **texto base**. Citas, poemas y latín van en Plex cursiva, nunca en mayúsculas.

### Named Rules
**Regla del titular gigante.** Dos líneas: la primera en rojo, la segunda rellena con una foto (`background-clip: text`) y perfilada en tinta. Los títulos de una palabra llevan artículo ("La / historia", "Los / titulares"); los largos se resumen. Las parejas se escriben por ruta en `headlines.ts`, en español y en inglés. Una ruta que no esté ahí reparte su propio título en dos líneas igualadas; si es una sola palabra, queda en una línea con foto, así que conviene darle entrada.

**Regla del cuerpo calculado.** `composeTitle` (`title.ts`) calcula el tamaño con los anchos reales de cada letra: `--d = min(22, 95 / ancho)` y `--m = min(30, 89 / ancho)`, en vw. No se fijan tamaños a mano. En pantallas bajas la letra cede para que la cabecera quepa entera.

**Regla de la primera pantalla.** Desde 900px, toda cabecera ocupa el 100 % de la pantalla, como la portada (que cuenta también la cinta): titular a la misma altura, subtítulo del mismo cuerpo (1.25rem, 500) y anclado abajo. El cuerpo del titular es el mismo en todas, salvo cuando la palabra no cabe a lo ancho. Escudo, migas y las dos líneas empiezan en la misma vertical: `opticalInset` descuenta el hueco propio de la primera letra.

**Sin sangrado.** Las dos líneas del titular empiezan en la misma vertical. Se probó a adelantar la segunda y se descartó.

**Regla del dato a la derecha.** En escritorio, la fecha o el dato de la cabecera va a la derecha, en la línea del subtítulo, para dejar más alto al titular.

**Regla de no repetir.** Si el título completo empieza igual que el titular gigante, lo repetido queda solo para lectores de pantalla (`splitRepeated`): "LXXV / aniversario" y debajo "de la bendición de Nuestra Señora de los Dolores". Ese título va a 1.625-2rem. Si una página necesita otro subtítulo o un dato propio, se escribe en `captions` de `headlines.ts` (Stabat Mater).

**Regla del nombre.** El nombre de la cofradía solo se parte después de la "y": "Cofradía del Santo Sepulcro y / Nuestra Señora de los Dolores". Se compone con `brand.line1` y `brand.line2` en `<span>` separados: en bloque en la portada (`.r-name`). No se escribe como texto corrido. La barra usa la forma corta "Santo Sepulcro · Dolores".

**Regla de los intervalos.** "1931-1952" no se parte en dos líneas: los títulos pasan por `keepRanges`. Única excepción: en la cronología vertical de escritorio los dos años van uno debajo del otro.

## Layout

Todo va a sangre, con margen lateral `--gutter` y sin contenedor centrado. Las secciones respiran 4.5rem. Los títulos de apartado van en `--red`. El de un texto largo acompaña a la lectura (fijo bajo la cabecera, desde 1000px). Desde 900px, título y lectura van en dos columnas (17.5rem y el resto, separación de 3rem); en el cuerpo de página, desde 1000px. Los textos breves se reparten en dos columnas; los largos, en una. Listados, rejillas y cronologías ocupan todo el ancho con el título encima.

Cortes principales: 900px (composición), 1000px (cuerpo de página), 1100px (404) y 1280px (menú completo).

En las páginas interiores no hay columna lateral: los apartados van en una tira bajo la cabecera (`.r-strip`, solo con más de tres) y las páginas hermanas, al final, en "En esta sección" (`Siblings.astro`), salvo que la página ya contenga un listado.

## Elevation & Depth

No hay sombras ni capas: la profundidad sale de invertir el fondo. La única transparencia son las dos láminas de la cabecera de detalle (fondo al 80% con desenfoque de 14px), que sostienen migas y título sobre la foto. Las fotos no llevan velo ni degradado.

## Shapes

Esquinas rectas en todo (`border-radius: 0`, también en las clases `rounded` heredadas). Filete grueso de 4px (`--rule`) solo para abrir listados; línea de 1px entre filas; 2px en historia, filtros y subrayados. Los iconos son trazos SVG sin relleno.

## Components

### Botones
Bloque de color sin adornos. Hover: se invierte a tinta sobre fondo. La variante `.is-plain` es transparente, con filete interior de 4px. La grande ocupa todo el ancho en la portada hasta 599px.

### Cabecera y menús
Barra fija de 4rem, opaca. Desde 1280px, menú completo con desplegable en panel a todo el ancho y la sección en letra perfilada; por debajo, menú a pantalla con los apartados en letra grande y "Hazte hermano" en rojo abajo. Conserva los `id`, clases de estado y `data-*` de la cabecera actual porque comparten script. Al abrirlo, la página se oscurece (negro al 72 %) y el menú se cierra por abajo con una línea roja de 6px, porque hay secciones de su mismo color.

### Las dos cabeceras de página (`PageHero.astro`)
- **Titular gigante:** niveles 1 y 2: secciones (La Cofradía, Cultos, Contacto, textos legales...) y sus apartados directos (Historia, Stabat Mater, Grupo Joven...).
- **Detalle:** del nivel 3 en adelante, y los cuatro titulares, única excepción, porque el rostro es el contenido. Lo decide `isDetail` por la profundidad de la ruta: una página nueva coge sola su cabecera. Palabra roja en vertical a la izquierda y foto a sangre hasta el borde derecho (o en espejo); migas arriba y título abajo, en láminas. En móvil el título baja al fondo de página, bajo la foto.

La palabra vertical se define en `words` de `headlines.ts`; noticias y álbumes usan su fecha ("14 jun"), salvo los álbumes sin fecha, que también tienen su palabra en `words` (Custodia, Titulares). Las páginas hermanas comparten siempre cabecera: Cronología, Aniversarios y Horarios son de consulta, pero llevan la de detalle como el resto de Historia y Sede canónica. Su cuerpo depende de su largo en em (`--long`) para no superar la altura de la foto. Si una página de detalle no tiene foto, lleva en su lugar el escudo delineado sobre gris (`--empty`), igual que los listados; nunca sobre rojo. Nada tapa los rostros: si el título cae sobre una imagen situada a la izquierda de la foto, la página se añade a `mirrored` y la palabra roja (que también sube, de abajo arriba) y la lámina pasan a la derecha; si la imagen está en el centro, se ajusta el encuadre en `focus`. Los títulos de más de 55 letras bajan de cuerpo. Las secciones sin foto propia rellenan la letra con `fallbackPhotos`.

### Listado que se abre (`ExpandList.astro`)
La pieza propia del theme. Filas de letra grande que descubren texto y foto; la foto llega al borde de la pantalla y se destapa de derecha a izquierda. `CardGrid` lo usa para accesos a subpáginas; lo fechado (noticias y álbumes) sigue en rejilla. La noticia destacada lleva la foto a sangre, pegada al borde izquierdo y a todo el alto de su bloque.

**Regla de la altura constante.** Con ratón y desde 900px hay siempre una fila abierta, la primera al cargar, y todas las filas con foto abren el mismo hueco: `--open: clamp(17rem, 30vw, 28rem)`. Una se abre mientras otra se cierra, con la misma duración y curva, y nada se mueve bajo el puntero. Ningún contenido puede estirar una fila: el texto ha de caber en ese hueco.

- Ratón: abre tras 80ms de pausa, para no abrir todo al cruzar el listado. El enlace cubre la fila.
- Teclado: se abre la fila enfocada.
- Táctil: cada fila tiene su botón y se abre sin cerrar las demás; el enlace navega al primer toque.
- Sin JavaScript: todas quedan abiertas.

### Panel de filas (`.r-panel`)
Identidad en la portada y "Herederos de" en La Cofradía (`Heirs.astro`). Título o año perfilado a la izquierda y texto a la derecha; en hover, la letra se rellena con `--panel-red`.

### LXXV aniversario
- **El sentido del aniversario (`Sense.astro`):** título y lectura en dos columnas, como los demás apartados; a la derecha, la foto de la bendición entera, pegada al borde superior y al derecho, con el pie debajo.
- **Logotipo del aniversario (`LxxvLogo.astro`):** apartado propio tras "El sentido del aniversario", en dos columnas: título y explicación (`texts.ts`) a la izquierda, logotipo grande a la derecha; en móvil, debajo. Se funde con el fondo por mezcla (rojo en claro, perla en oscuro), sin recuadro blanco.
- **Siete ejes (`Axes.astro`):** usa las filas del panel sin invertir el fondo: sigue la alternancia de capítulos en claro y en oscuro. Desde 900px, una foto fija ocupa el 40 % izquierdo y cambia con el eje que se lee: la nueva sube sobre la anterior (.7s) y su cifra perfilada se rellena de `--panel-giant`. En móvil, cada foto va sobre su eje y las cifras son macizas. Las fotos se eligen en la propia página (`axisPhotos`). La numeración responde al contenido: siete ejes por los siete dolores.

### Cronología
- **Páginas (`Timeline.astro`):** lista vertical en panel a sangre. Año suelto, perfilado y enorme; intervalo, al mismo cuerpo, con los dos años uno debajo del otro y sin guion en escritorio, y en una línea en móvil; cada cifra en una casilla de .512em para que formen columna; fecha escrita, maciza y más pequeña.
- **Portada (`.r-years`):** tira horizontal sobre rojo, cortada en el borde derecho para invitar a desplazarse. Es una región con nombre, enfocable con teclado.

### Cierre y pie (`Footer.astro`)
Todas las páginas terminan en un campo rojo con "Hazte hermano" gigante y accesos directos; en la portada es mayor y lleva flecha. No aparece en la propia página de Hazte hermano. Desde 900px, la llamada y el pie llenan juntos la última pantalla (`.r-end.is-full`): el pie conserva su alto y el rojo crece con lo que sobra, con el titular arriba a todo el ancho y los accesos anclados abajo, como en las cabeceras. En móvil no se fuerza: el contenido ya supera la pantalla. Debajo, el pie: escudo en contorno con el nombre alrededor, en el gris del texto; teléfono como cifra gigante, correo en letra de titulares y dirección; redes en una tabla con filetes, y una última línea con los enlaces legales. No se añaden otros botones de cierre: `CtaButtons` no se muestra en el theme.

### El manto (`manto/Manto.astro`, `manto/viewer.ts`)
- Página propia en `/theme-r/manto` y `/theme-r/en/manto`. Manto a la izquierda y selección a la derecha, juntos del alto de la pantalla; en móvil, uno debajo del otro y el total pegado abajo.
- El papel es blanco en los dos modos, como el cartel impreso. La rejilla impresa se conserva en la imagen y la de la web se pinta justo encima: líneas blancas sobre el manto y negras fuera. Los números de los bordes son texto propio y coinciden con los del cartel (73 columnas y 72 filas).
- Libre: el manto sin tapar. Tu selección: velo blanco con borde rojo. Ya donado: rojo con la cruz potenzada del escudo en blanco (`cross.ts`), sin corona, lanza ni escalera, para distinguirlo también sin ver el color.
- Zonas enteras: vistas, sobretoca, tres ráfagas y catorce medallones, en un acordeón del panel. Están dibujadas a mano con rectángulos en `src/lib/manto/zonas.ts`, con bordes rectos y simétricas; un cuadrito pertenece como mucho a una. Los medallones se numeran de menor a mayor: del 1 al 7 los de la izquierda y del 8 al 14 los de la derecha. El encaje, las guirnaldas y el terciopelo liso se eligen sueltos.
- Precio: 10 € el cuadrito suelto y precio cerrado la zona entera (`PRICES` y `MEDALLION_PRICES`). Si ya hay cuadritos con dueño, se descuentan en proporción y se redondea a decenas. `quote()` es la única cuenta: la usan el visor y el registro.
- Con la ventana baja (menos de 860 px de alto) el manto se queda quieto y el panel corre con la página.
- Ranking de donativos debajo de "El diseño", de mayor a menor: los diez primeros a la vista y el resto desplegable. Sin nombre público, "Anónimo".
- Las teselas y la geometría salen de `scripts/manto-teselas.mjs`; no se editan a mano. Si cambia la imagen, se sube la versión de la carpeta (`v1`).

### Movimiento
Curva única de la web, `--ease-out-expo` (`cubic-bezier(.16, 1, .3, 1)`), y `--slide` (`cubic-bezier(.65, 0, .15, 1)`) para abrir y cerrar filas.
- Portada: las dos palabras suben desde su línea de base (.8s, la segunda con .09s de retardo), solo en la carga directa; al llegar navegando no se repite.
- Cronología de la portada: se difumina por el lado en el que queda contenido y avanza con dos flechas.
- Cinta: vuelta de 36s, solo mientras está a la vista, y se detiene al pasar el ratón o con su botón de pausa (al tocarla o con el teclado).
- Listado: .45s la fila y .6s la foto. Menús: .28s. La foto de la fila viaja a la cabecera de la página enlazada (View Transitions).
- **Movimiento reducido:** la cinta queda quieta, portada y menús aparecen sin animación, las filas cambian al instante y la foto entra con un fundido de .2s.

### Accesibilidad
- Objetivo AA. Sobre el fondo: tinta 16,8:1 en claro y 17,3:1 en oscuro; secundario 8,1:1 y 7,9:1; `--red-text` 7,2:1 y 5,8:1. Texto sobre rojo, 7,2:1 y 5,7:1. El rojo de campo sobre fondo oscuro da 3,0:1: solo para letra gigante.
- Un único h1. Si el titular gigante dice lo mismo que el título, es el h1; si lo resume, se oculta a lectores (`aria-hidden`) y el h1 completo va debajo. Palabras verticales, cinta y 404 son decorativas.
- Foco visible de 3px en `--red-text`, separado 3px; sobre rojo, en `--on-red`.
- Zonas de pulsación de 2.75rem en botones, filas y tiras.
- Con colores forzados, la letra rellena o perfilada vuelve a ser texto normal. Con transparencia reducida, las láminas son opacas.

## Do's and Don'ts

### Do:
- **Do** dar a cada página nueva su pareja en `headlines.ts` o, si es de detalle, su palabra en `words`, en los dos idiomas; y su foto en `pagePhotos.ts` para los listados de páginas hermanas.
- **Do** comprobar cada pieza en claro y en oscuro: el panel se invierte con el modo.
- **Do** llevar los bloques de color de borde a borde, con `--gutter` como margen interior.
- **Do** limitar los selectores nuevos a `.theme-r` o al prefijo `r-`.

### Don't:
- **Don't** poner dos paneles o dos campos rojos seguidos.
- **Don't** usar `--red` para texto pequeño sobre fondo oscuro: para eso está `--red-text`.
- **Don't** añadir sombras, esquinas redondeadas, velos sobre las fotos ni etiquetas pequeñas encima de los títulos; la fecha y la categoría van debajo.
- **Don't** variar la altura de una sola fila del listado.
- **Don't** editar páginas o componentes compartidos para un ajuste que solo necesita el theme, ni escribir `/theme-r/` a mano en los enlaces.

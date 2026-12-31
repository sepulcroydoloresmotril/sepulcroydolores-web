# Guía de migración Astro → Next.js (`nextjs-astro/`)

Cimientos dejados por el agente "foundation". Versiones: **Next 16.5.1**, **React 19.3.1**, Tailwind 4.3, TypeScript 5.9, pnpm 11
(proyecto independiente: tiene su propio `pnpm-workspace.yaml`; se instala con `pnpm -C nextjs-astro install`).
La web original sigue en la raíz del repo (solo lectura). **Lee `node_modules/next/dist/docs/` antes de usar una API de Next** (ver `AGENTS.md`).

## Comandos

```bash
pnpm -C nextjs-astro dev
pnpm -C nextjs-astro build
pnpm -C nextjs-astro exec tsc --noEmit      # o: pnpm -C nextjs-astro typecheck
pnpm -C nextjs-astro lint
```

## Qué hay ya hecho

| Astro | Next (`nextjs-astro/`) |
| --- | --- |
| `src/locales`, `src/data`, `src/lib`, `src/constants`, `src/assets`, `public/` | copiados tal cual (solo cambian `ImageMetadata` → `StaticImageData` de `next/image`, `astro:env` → `process.env`) |
| `astro.config.mjs` (redirects, env, vite) | `next.config.ts` |
| `src/middleware.ts` | `src/proxy.ts` (en Next 16 `middleware` se llama `proxy`) |
| `src/layouts/Layout.astro` (`<head>`, fuentes, body, SpeedInsights) | `src/components/layout/RootLayout.tsx` + `src/app/(es)/layout.tsx` y `src/app/(en)/en/layout.tsx` |
| props `header` / `footer` de `Layout` | `src/components/layout/PageShell.tsx` |
| metas de `Layout.astro` (`title`, `description`, `keywords`, `image`) | `buildMetadata()` en `src/lib/metadata.ts` |
| `<style is:global>` de `Layout.astro` + `tailwind.config.mjs` | `src/app/globals.css` |
| script inline de ClientRouter | `src/components/transitions/NavigationEvents.tsx` |
| `class:list` | `cx()` en `src/lib/cx.ts` |
| `src/lib/viewTransitions.ts` | idéntico (`sharedTransition`) |

## Estructura de rutas y vistas

- **Vistas**: `src/views/<sección>/<página>.tsx`, componente (servidor por defecto) con prop `locale: Locale` (+ lo que necesite). Aquí va todo el contenido; es el equivalente de `src/pages/**/*.astro`.
- **Rutas**: solo renderizan la vista y exportan `generateMetadata`:
  - español: `src/app/(es)/<ruta>/page.tsx` (URL `/<ruta>`)
  - inglés: `src/app/(en)/en/<ruta>/page.tsx` (URL `/en/<ruta>`)
  - Ejemplo en `src/app/(es)/page.tsx` y `src/app/(en)/en/page.tsx` (con `src/views/home/home.tsx` como placeholder que debe sustituirse).
- Dos **root layouts** (`(es)` con `lang="es"` y `(en)/en` con `lang="en"`). Consecuencias:
  - Navegar de es a en (cambio de idioma) es una **carga completa** del documento (no hay view transition ahí). Dentro de un idioma la navegación es cliente.
  - No existe `app/layout.tsx`. No crees nada fuera de los grupos salvo `globals.css` y `global-not-found.tsx`.
- `generateMetadata` de una página:

```tsx
import { buildMetadata } from "@/lib/metadata";
export function generateMetadata(): Metadata {
  return buildMetadata({ title, description, keywords, image: "/img/social/portada.webp", path: "/cultos", locale: "es" });
}
```
  `path` = `Astro.url.pathname` (con `/en` en inglés). `image` se pasa igual que a `Layout` (ruta pública o URL absoluta; `ContentPage` resolvía claves del registro con `getImage`: en Next usa `images[key].src.src` — URL estática hasheada — y se hace absoluta con `PUBLIC_SITE_URL` — ver `metadataBase`).
- Cada vista decide cabecera y pie como en Astro: `<PageShell locale={locale} header footer>…</PageShell>` (props opcionales, por defecto `false`). **El agente de Header/Footer debe editar `PageShell.tsx`** (hay `TODO` con los puntos exactos). El `<html>`/`<body>` ya los pone el root layout.
- Si una página es dinámica en Astro (SSR con fecha actual: agenda, actualidad, `new Date()`, etc.) añade `export const dynamic = "force-dynamic"` en su `page.tsx` o `export const revalidate = N`. Next prerenderiza por defecto; Astro renderizaba todo en servidor.

## Equivalencias Astro → Next

| Astro | Next |
| --- | --- |
| `Astro.props` | props del componente. Interfaces `Props` → `interface Props` + `function X({ a, b }: Props)` |
| `Astro.url.pathname` | en rutas: constante de la ruta o `params`; en componentes cliente: `usePathname()`; en servidor, pasa `path` por props desde la ruta |
| `getLocale(Astro.url.pathname)` | la ruta conoce su idioma: pasa `locale` como prop (ya hecho en el ejemplo) |
| `<slot />` | `children` (`ReactNode`) |
| `<slot name="x" />` / `<Foo slot="x">` | prop `x?: ReactNode` (ej. `head`, `aside`) |
| `Astro.slots.has("x")` | `x != null` |
| `class:list={[...]}` | `className={cx(...)}` (`@/lib/cx`; acepta strings, arrays, `{clase: cond}`) |
| `class="..."` | `className="..."` (también `htmlFor`, `tabIndex`, `crossOrigin`, `hrefLang`…; atributos SVG en camelCase) |
| `set:html={s}` | `dangerouslySetInnerHTML={{ __html: s }}` |
| `<style>` con ámbito | **CSS Module** `Componente.module.css` con las mismas reglas (`import s from "./X.module.css"`; `className={s.clase}`). Los selectores `:global(...)` funcionan igual en CSS Modules. Los selectores sobre etiquetas sueltas necesitan una clase local (Modules exige "pure selectors"). Ojo: el CSS sin capa gana a las utilidades de Tailwind v4 (en Astro los estilos con ámbito ya ganaban por especificidad) |
| `<style is:global>` | `globals.css` (o `:global` en el module) |
| `<script>` / `is:inline` con `astro:page-load`, `onPage` | componente `"use client"` con `useEffect(() => { …; return () => limpieza }, [])`. Los listeners de `window`/`document` se retiran en la limpieza (sustituye `AbortController` + `astro:before-swap`). Ya no hace falta volver a ejecutar tras cada navegación: el componente se monta/desmonta con la página. Para repetir algo en cada navegación: `usePathname()` como dependencia |
| `<a href>` interno | `<Link href>` de `next/link` (externos y `mailto:` siguen con `<a>`). Usa `localizeHref(href, locale)` como antes |
| `data-partial-link` / `src/scripts/partialNav.ts` | `<PartialLink>` (ver "Navegación parcial") |
| `<Image>`/`<Picture>` de `astro:assets` | `next/image` (ver abajo) |
| `import.meta.env.PUBLIC_X` | `process.env.PUBLIC_X` (ver "Entorno") |
| `Astro.redirect`, `Astro.response.status` | `redirect()` de `next/navigation`; el 404 lo da el proxy |
| `getStaticPaths` | `generateStaticParams` |
| `await Astro.glob / import.meta.glob` | imports explícitos o `fs` en servidor |
| `.astro` de `components/` | componente React `.tsx` en `src/components/` mismo nombre (servidor salvo que use estado/efectos) |

### Imágenes (`astro:assets` → `next/image`)

| Astro | Next |
| --- | --- |
| `src={entry.src}` (ImageMetadata) | `src={entry.src}` (`StaticImageData`: ya trae `width`/`height`; no hace falta `width`/`height`) |
| `widths={[360,640,900]}` + `sizes="…"` | `sizes="…"` (mismo valor). Next genera el srcset con sus `deviceSizes`/`imageSizes` (no admite widths a medida; si hace falta fidelidad, ajusta `images.deviceSizes` en `next.config.ts`) |
| `densities` | no existe; con `sizes` se usa `w`. Para tamaño fijo: `width`/`height` y Next genera 1x/2x |
| `format="webp"` / `formats={["avif","webp"]}` | negociación automática; `images.formats` ya es `avif`+`webp` en `next.config.ts` |
| `quality={82}` | `quality={82}` (permitidas: 75 y 82 en `images.qualities`; añade otras ahí si se usan) |
| `loading="eager"` | `priority` (o `loading="eager"`) |
| `<Image class="…">` | `className`; con `fill` el contenedor ha de ser `relative`; `h-full w-full object-cover` se mantiene |
| `pictureAttributes={{class:"contents"}}` | `<Picture>` no existe: `next/image` ya emite `<img>` sin `<picture>`; no hace falta |
| `getImage({src, width, format})` (server) | no hay equivalente; usa `entry.src.src` (URL estática) o `/_next/image?url=<src>&w=<w>&q=75` |
| `inferSize` para remotas | `width`/`height` explícitos + `images.remotePatterns` |

## View transitions

- **API elegida**: View Transitions nativas vía React 19.3 (`<ViewTransition>` de `react`; en Next 16.3+ no hay `experimental.viewTransition`, funciona sin configuración). Las navegaciones con `<Link>`/`router.push` son transiciones de React y arrancan `document.startViewTransition`.
- `NavigationEvents` (montado en ambos root layouts) hace lo que hacía el script inline de `Layout.astro`: `vt-leaving` al salir, `vt-arrival`+`vt-in` al llegar (`vt-in` se quita al terminar), actualización de `#header-nav` (`is-scrolled`, `--header-surface-opacity`). Envuelve `document.startViewTransition`, e ignora las transiciones del tema (`html.theme-switching`) y del visor (`html.vt-viewer`); **el Header y el visor deben seguir poniendo esas clases antes de llamar a `startViewTransition`**.
- La transición `root` (fundido de 250 ms con `--ease-out-expo`) y las reglas `::view-transition-*` están en `globals.css`, idénticas a Astro. Un centinela de 1px (`.vt-sentinel`) dentro de `NavigationEvents` existe solo para que React arranque la transición en todas las navegaciones.
- **Nombres compartidos**: `sharedTransition()` de `src/lib/viewTransitions.ts` se reutiliza sin cambios, pero devuelve una cadena CSS (válida en Astro). En React usa `style={sharedTransitionStyle(path, "foto" | "titulo")}` de `@/lib/sharedTransitionStyle` (misma lógica, devuelve `{ viewTransitionName, viewTransitionClass }`). Los marcadores `data-vt="card"` (tarjeta) y `data-vt="hero"` (cabecera) se mantienen.
- **No igualable**: atrás/adelante del navegador (React no anima `popstate`, ni siquiera con nombres compartidos); el cambio de idioma es/en (documento nuevo). La clase `vt-arrival` y la cabecera sí se actualizan en esos casos.
- El `<html>` persiste en la navegación cliente, así que la clase `dark` no se pierde (no hace falta restaurarla). En carga completa (cambio de idioma, recarga) un script en `<head>` (`RootLayout`) quita `dark` si `localStorage.theme === "light"` antes de pintar; el Header guarda el tema en `localStorage["theme"]` con valor `"dark"`/`"light"` (ver `Header.astro`). `<html>` lleva `suppressHydrationWarning`.

## Entorno (env)

- `SHOW_LXXV_ANIVERSARIO`: `process.env.SHOW_LXXV_ANIVERSARIO === "true"` (`src/lib/lxxv.ts`), solo servidor. Se evalúa al renderizar; en páginas prerenderizadas queda fijado al build (cambiar la variable exige redeploy, como en Vercel).
- `PUBLIC_*`: **se conservan los nombres** (no se renombran a `NEXT_PUBLIC_*`, así no hay que tocar las variables de Vercel) y `next.config.ts` las incrusta con `env` en tiempo de build: `PUBLIC_SITE_URL`, `PUBLIC_GOOGLE_FORM_URL`, `PUBLIC_FACEBOOK_URL`, `PUBLIC_INSTAGRAM_URL`, `PUBLIC_FACEBOOK_JOVEN_URL`, `PUBLIC_INSTAGRAM_JOVEN_URL`. Lee siempre `process.env.PUBLIC_X` (no `process.env[name]` dinámico: Next sustituye solo accesos literales). Si añades otra, inclúyela en `publicEnvNames`. `src/lib/site.ts` exporta `SITE_URL`.
- Los `.env*` se leen de `nextjs-astro/` (no de la raíz). Ver `.env.example`.
- Las constantes `PUBLIC_MOTRIL_*` de `PlaceSection.astro` eran constantes locales, no variables de entorno.

## 404, proxy y redirects

- `src/proxy.ts`: páginas ocultas (`hiddenPages.ts`) y rutas LXXV (si oculto) → reescritura con **status 404** a `/error-404` (es) o `/en/error-404` (en), que son páginas normales (`src/app/(es)/error-404`, `src/app/(en)/en/error-404`) con la vista `src/views/not-found/not-found.tsx` (**placeholder**: portar `src/pages/404.astro` ahí). La ruta pedida llega en la cabecera `x-requested-path` (equivale a `Astro.originPathname`). `notFound()` NO sirve con dos root layouts (Next devuelve el shell de error sin SSR); no lo uses en las vistas: para un contenido inexistente (p. ej. noticia no encontrada) haz una reescritura/redirección o devuelve la vista de 404 desde el proxy.
- URLs inexistentes: `src/app/global-not-found.tsx` (experimental `globalNotFound`, status 404), con `NotFoundGlobal` (idioma según `usePathname` en cliente; el `<html lang>` queda `es`).
- `next.config.ts` → `redirects()` con los mismos redirects de `astro.config.mjs`, usando `statusCode` 301/302 exactos. `/formulario` → `PUBLIC_GOOGLE_FORM_URL` con el mismo fallback.
- `allowedDevOrigins: ["*.trycloudflare.com"]`.

## Fuentes

Los `woff2` de fontsource (EB Garamond latin/latin-ext, Lato 400 latin/latin-ext) están copiados en `public/fonts/` (Next no tiene `?url`), con los `@font-face` idénticos y `unicode-range` en `components/layout/fonts.ts`, y preload de los dos latinos. Cabecera `Cache-Control: immutable` configurada. `Roman SD` sigue en `/fonts/roman_sd.ttf` (`globals.css`). Si actualizas fontsource, vuelve a copiar los archivos.

## Tailwind 3 → 4: diferencias compensadas

Configuración portada a `globals.css` (`@theme`, `@custom-variant dark`). Colores por tema con variables (`brand-gold`, `brand-accent`, `surface`, `surface-2`, `line`, `line-strong`, `muted`) usan `@theme inline` para que sigan respetando `.surface-dark`; la opacidad (`text-brand-accent/70`) sale de `color-mix` (v4 necesita `@supports color-mix`, navegadores de 2023+).

- `max-w-site` / `max-w-site-x` → `--container-site(-x)` (en v4 `max-w-*` sale de `--container-*`).
- `bg-surface`, `border-line`, `divide-line`, `text-muted`: en v4 un `--color-x` genera todas las utilidades de color (`text-surface`, `bg-line`…); los nombres usados funcionan igual.
- `ease-out-expo` → `--ease-out-expo`; `tracking-cofrade` → `--tracking-cofrade`; `font-roman|lato|garamond` con los fallbacks serif/sans de v3.
- Borde por defecto `gray-200` (v4: `currentColor`), cursor `pointer` en botones, color de `placeholder` gray-400, `<dialog>` con `margin:auto`, ring por defecto 3px azul: capa `@layer base` de compatibilidad de la guía oficial.
- `outline-none`: en v4 es `outline-style:none`; se redefine con `@utility` a la semántica de v3 (contorno transparente de 2px).
- `shadow-sm`: v4 lo renombró (`shadow-xs`); se restaura el valor de v3 con `--shadow-sm`. `rounded`/`blur`/`ring` sin sufijo: no se usan en la web (si aparecen, `rounded-sm`→`rounded-xs`, `blur`/`ring` cambian; ver guía).
- `hoverOnlyWhenSupported`: es el comportamiento por defecto de v4 (`@media (hover:hover)`).
- Capas: en v4 el CSS **sin capa** gana a las utilidades. Del `<style is:global>` de `Layout.astro` las reglas de baja especificidad (`html`, `body`, `a`, `:focus-visible`, `h1,h2,h3`, `::selection`…) están en `@layer base` para que las utilidades las sigan sobreescribiendo como en v3; las que ganaban por especificidad (`h1.font-garamond`, `#header-nav`, `html.menu-locked`, view transitions) van sin capa.
- No compensado (revisar al portar): `space-y-*`/`divide-*` usan otro selector (`:not(:last-child)`; afecta a hijos `hidden`); `transform`/`scale`/`rotate` usan las propiedades individuales `scale`, `rotate`, `translate`; variantes apiladas se aplican de izquierda a derecha; `bg-gradient-to-*` sigue funcionando (alias de `bg-linear-to-*`); `!` importante puede ir delante (v3) o detrás (v4); sintaxis `bg-[--var]` es ahora `bg-(--var)`; `font-sans` de v4 usa `-apple-system…` en vez de `ui-sans-serif…` (la web fija `html { font-family: Lato… }`, así que no cambia nada visible).
- `@apply` (usado en `pages/cruces/index.astro`) dentro de un CSS Module necesita `@reference "../../app/globals.css";` al principio.

## Cosas que no compilan / stubs

Nada de `src/data`, `src/lib`, `src/locales`, `src/constants` importa componentes `.astro`; no hay stubs. `src/assets/images/README.md` (copiado) menciona `astro:assets`; es solo documentación.

## Notas de configuración

- No se usa `cacheComponents` (que crea-next-app activó por defecto): obliga a Suspense para `Date`, `headers()`, etc., y mantiene las rutas ocultas con `<Activity>` (ids duplicados como `#header-nav`). Se desactivó junto con `partialPrefetching`.
- `next.config.ts` conserva la regla de Turbopack para `@tailwindcss/turbopack` generada por el scaffold.
- `vercel.json`/adapter: `@vercel/speed-insights/next` y `@vercel/analytics/next` van en `RootLayout`.

## Navegación parcial (`data-partial-link`)

Sustituye a `src/scripts/partialNav.ts`. Filtros y paginación de listados (noticias, agenda, galería…) navegan en cliente con el fundido normal, pero sin volver arriba, con `aria-busy="true"` en `.page-surface` mientras carga (el atenuado de `.page-body` está en `components/transitions/partialNav.css`, ya importado por `PartialLink`) y, al llegar, el foco pasa a `[data-partial-link][aria-current]` (preventScroll).

- Cambia `<a data-partial-link href=… class=… aria-current=…>` por `<PartialLink href=… className=… aria-current=…>` (`@/components/transitions/PartialLink`). Con `data-partial-link="top"` (paginación) usa la prop `top`: `<PartialLink top href=… rel="next">`. Acepta el resto de props de `<Link>` salvo `scroll`. Salida HTML: `<a data-partial-link="" …>` / `data-partial-link="top"`.
- El enlace puede estar en un componente servidor (PartialLink es cliente); `aria-current` se calcula en el servidor como antes. La página debe renderizar `.page-surface` (lo hace `ContentPage`) y el listado dentro de `.page-body`.
- Requiere `<PartialNavEvents />` (`@/components/transitions/PartialNavEvents`) montado una vez en cada root layout (junto a `NavigationEvents`); las páginas no lo montan. Detecta el fin por cambio de pathname/searchParams: quita `aria-busy`, restaura el scroll, enfoca el enlace activo y, con `top`, hace `scrollIntoView` suave (instantáneo con `prefers-reduced-motion`) si el principio de `.page-surface` quedó por encima.
- La página del listado ha de leer `searchParams` (`await searchParams`), así que es dinámica; si hace falta, `export const dynamic = "force-dynamic"`.
- Si el destino coincide con la URL actual (filtro ya activo) no hay atenuado. Una red de seguridad de 10 s quita `aria-busy` si la navegación no llega. Atrás/adelante: router normal. Sin JS, enlaces normales.
- Ruta de prueba: `/dev-client-nav` (`src/app/(es)/dev-client-nav/page.tsx`; monta `PartialNavEvents` por su cuenta; borrar al terminar la migración, o quitar ese montaje cuando esté en el layout).

## Revisión de la fase 1 (obligatorio para las páginas)

- **Especificidad de estilos con ámbito.** Astro añade `[data-astro-cid-…]` (0,1,0) a cada selector compuesto de un `<style>` con ámbito; un CSS Module no. Por eso todo CSS portado desde un `<style>` sin `is:global` lleva `:not(._)` en cada compuesto (p. ej. `.hero-title:not(._)`, `.a:not(._) > img:not(._)`), salvo `:global(...)`, `html`, `:root` y `body`. Al terminar, pasa `python3 scripts/astro-scope.py <tus .css>` (idempotente) sobre los CSS que crees a partir de estilos con ámbito. No lo pases sobre CSS portado de `<style is:global>`.
- **line-height de Tailwind 3.** `globals.css` ya reproduce la precedencia de v3 entre `sm:text-*` y `leading-*`. Copia las clases tal cual; no compenses nada a mano.
- **Metadatos.** `buildMetadata` / `contentPageMetadata` reciben la ruta española en `path` y `locale`; la ruta servida (`/en/...`) se calcula sola.
- **Figure** acepta `className` (y `class` por compatibilidad).
- **404.** Las páginas `error-404` (es y en) deben pasar a `PageShell` / vista `path={requestedPath}` (cabecera `x-requested-path`).
- **Header/Footer.** `PageShell` ya los renderiza (`header`, `footer`, `path?`, `spacetop?`).
- **Navegación parcial.** `PartialNavEvents` ya está montado en `RootLayout`; las páginas solo usan `<PartialLink>`.

## Verificación final (fase 3): ajustes de paridad

Comparación automática Astro (dev) vs Next (build) en Chrome headless: texto y estado HTTP de 189 rutas, metadatos de `<head>`, redirects, 404 y anclas, y posición/tamaño/color de cada texto e imagen a 1440 px (189 rutas) y 390 px (95 rutas en español). Resultado: sin diferencias salvo redondeos de 1-3 px.

Ajustes que lo hicieron posible (no deshacer):
- **Capas.** Tailwind 4 mete sus utilidades en `@layer utilities`; el CSS sin capa les ganaba siempre. Todo el CSS portado de componentes y vistas va dentro de `@layer utilities { … }` (como en v3, decide la especificidad). Hazlo igual en CSS nuevo.
- **`space-y-*`** con la semántica de v3 (margen superior a partir del segundo hijo) en `globals.css`.
- **Hueco del `<script>` del visor.** Astro escribe el `<script>` de PhotoViewer dentro de `.page-body` y cuenta para `space-y-14`. `withScriptSlot` (`components/page/autoToc.tsx`) pone un `<template>` en el mismo sitio: al principio del contenido, o antes del fragmento de una lista `.map(<>…</>)` que contiene el primer visor. Una vista puede colocarlo a mano (`noticia-detalle.tsx`).
- **Recorridos del árbol** (`withAutoToc`, `withScriptSlot`): las referencias de componentes cliente lanzan al inspeccionarlas en el servidor; `isCallable` las descarta sin cortar la búsqueda.
- **View transitions.** React quita `view-transition-name: root` al `<html>` y la página nueva no se capturaba: `html { view-transition-name: root !important; }`.
- **Espacios en JSX.** Separadores en su propia línea (`·`) entre enlaces se escriben `{" · "}`.

Diferencias conocidas que se aceptan: srcset y anchos de imagen de Next; og:url/hreflang de la portada sin barra final; atrás/adelante sin fundido; cambio de idioma con recarga completa; 404 de slugs inexistentes con la vista global.

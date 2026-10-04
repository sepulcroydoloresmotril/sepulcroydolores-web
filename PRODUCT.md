# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Product Purpose

Sitio oficial de la Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril. Presenta su historia, patrimonio, identidad sacramental, misión, actividad y contacto. Los textos existentes son la fuente de verdad para la alternativa solicitada.

## Users

Inferido del contenido existente: hermanos, personas interesadas en participar y visitantes que quieren conocer la cofradía y su patrimonio en Motril. No se ha establecido una prioridad diferente entre estos públicos.

## Capabilities and Constraints

- Aplicación web existente en Astro, con contenido en español e inglés.
- Mantener el contenido y destinos funcionales de la home: historia, patrimonio, identidad, misión, enlaces, conferencias, inscripción y contacto.
- Crear una segunda home en `/alternative` completamente aislada del tema principal. La home actual conserva su implementación.
- El usuario solicita una mesa de decisión con varias propuestas visuales en imagen antes de construir la alternativa.

## Brand Commitments

- Nombre e identidad real de la cofradía y fotografías y escudos disponibles en el proyecto.
- Colores principales negro, blanco y rojo; secundarios plata y dorado.
- El usuario permite cambiar la tipografía si es necesario.
- La alternativa debe tener diseño moderno, premium y animaciones, con ambición de una web de referencia en Awwwards.

## Evidence on Hand

- Contenido de la home: `src/locales/es/home.ts` y versión inglesa.
- Identidad y contacto: `src/locales/es/shared.ts` y `src/components/Footer.astro`.
- Fotografías: `public/img/slider/slider1.webp`, `public/img/slider/slider2.webp` y `public/img/cristo_yacente_cara.jpg`.
- Escudos: `public/img/escudo*.webp`.
- Paleta de referencia: `tailwind.config.mjs`.

## Product Principles

- Preservar el contenido factual y la identidad de la cofradía.
- Hacer accesible el contenido y la participación durante todo el año.
- Aislar la alternativa en código y estilos del tema principal.
- Adaptar la experiencia a móvil y a la preferencia de movimiento reducido.

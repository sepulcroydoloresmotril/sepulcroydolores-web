# Mesa de decisión · /alternative

## Estado

Propuestas visuales solicitadas por el usuario antes de construir la segunda home. Ninguna dirección está aprobada. No se ha modificado la implementación de la home ni creado todavía la ruta `/alternative`.

- Mesa local activa (recuperada tras cerrarse el servidor anterior): http://127.0.0.1:63758/
- Clave de la sesión de decisión: `6a66b25a`.
- Recoger elección: `node /Users/fran/.agents/skills/impeccable/scripts/serve-question.mjs --wait --key 6a66b25a`.
- Actualizar la misma mesa: `node /Users/fran/.agents/skills/impeccable/scripts/serve-question.mjs --update --key 6a66b25a --payload .impeccable/mocks/decision/options-round-2.json`.
- Preferencia confirmada: mostrar imágenes antes de construir; `.impeccable/config.json` guarda `buildPath: comp`.

## Derivación

### Segunda ronda solicitada por el usuario

El usuario prefiere Cine procesional y Memoria revelada, solicita ambas en modo oscuro y rehacer las otras dos. Esto es una preferencia de dirección, no aprobación para implementar todavía. La segunda ronda conserva las dos composiciones preferidas con superficies oscuras y sustituye Archivo vivo y Clásica contemporánea por Umbral y Estandarte. Los prompts exactos se guardan en `prompts-round-2.json` y la mesa en `options-round-2.json`. Los originales de la primera ronda se conservan. La generación se interrumpió por límites de uso y se retomó cuando el servicio volvió a aceptar solicitudes.

- Cine procesional oscuro: `cine-procesional-dark.webp`.
- Memoria revelada oscuro corregida: `memoria-revelada-red-dark.webp`. El usuario aclaró que el gran bloque rojo original debe conservarse intacto: solo cambia la sección blanca inferior a negro y su texto a blanco. La versión `memoria-revelada-dark.webp` que quitaba el rojo queda descartada.
- Umbral: `umbral.webp`, retrato central y composición tipográfica espacial.
- Estandarte: `estandarte-final.webp`, plano rojo vertical y fotografía panorámica; revisión que elimina elementos añadidos por el generador.

Revisión visual de esta ronda: Cine conserva composición y fotografía, incluyendo historia oscura; Memoria conserva el gran bloque rojo, la tipografía ultracondensada y la composición original, cambiando solamente la sección blanca a oscuro; Umbral introduce un retrato central con serif itálica monumental; Estandarte se organiza con navegación lateral y plano rojo. Las pequeñas reinterpretaciones fotográficas de las maquetas se sustituyen por los archivos originales al implementar. Las cuatro propuestas siguen pendientes de elección.

Tras enviar una captura de error «clip», el usuario confirmó que quería continuar las propuestas de la web. No se ha trabajado en ese error.

La cofradía reúne patrimonio, memoria de Motril, culto y participación comunitaria. La home debe permitir conocer ese patrimonio y acceder a la vida de la hermandad. El contenido y la paleta están fijados; la tipografía está abierta. Se evita repetir la estructura actual de hero oscurecido y sucesivas tarjetas.

Lista previa ordenada por afinidad:

1. Cine procesional: fotografía documental y secuencia cinematográfica.
2. Catálogo de exposición: institución cultural contemporánea y escala museística.
3. Estandarte: grandes campos rojos y composición vertical, desde el textil procesional.
4. Partitura procesional: ritmo horizontal y secuencias entre capítulos.
5. Hoja de contactos: archivo fotográfico y comparación de encuadres.
6. Archivo vivo: estatutos y publicaciones, transformados en una portada contemporánea blanca y monumental.
7. Plaza nocturna: umbrales arquitectónicos y sucesión espacial de imágenes.

Semilla `1b81c64e`, modo `experience`, índice asignado 6. Consulta remota completada; pool `c3b204a1eed6`. Archivo vivo es la propuesta asignada. Cine procesional es la propuesta de mayor afinidad. El laboratorio fotográfico resultó competitivo al adaptarse al rojo institucional y a la memoria real; se presenta como Memoria revelada. El resto de referencias del catálogo se mantiene subordinado en la mesa, con su valoración y disciplina aprovechada documentadas en `options.json`.

## Propuestas y movimiento

- **Archivo vivo:** blanco predominante, nombre monumental, fotografía histórica y bloque rojo de inscripción. Entrada tipográfica por líneas, fotografías que se descubren con máscara y cronología que avanza con el scroll. En móvil, la lectura sigue el orden título, fotografía, acciones, historia.
- **Cine procesional:** fotografía nocturna protagonista, nombre blanco superpuesto, contraste con la sección siguiente blanca. Profundidad fotográfica suave al hacer scroll, cambio continuo de capítulos y transiciones de color. En móvil, un encuadre propio preserva el paso y las acciones.
- **Memoria revelada:** gran campo rojo, tipografía condensada, índice lateral y fotografía de plata. Revelado breve de las fotografías mediante un efecto continuo; el texto permanece disponible desde el inicio. En móvil, el índice pasa a navegación horizontal y el recorrido es vertical.
- **Clásica contemporánea:** referencia institucional de menor experimentación, estructura en dos columnas, fotografía nítida y tipografía serif. Apariciones discretas y hover preciso, con prioridad en legibilidad.

Todas deben conservar historia (cuatro hitos), patrimonio (dos titulares), identidad (tres ámbitos), misión (siete áreas), actualidad/accesos y contacto/datos de entidad. El estilo elegido se extiende a todo ese contenido. Las acciones siguen usando los destinos existentes, incluida la URL configurable del formulario.

## Límites de las imágenes conceptuales

Las maquetas están generadas con `image_gen` y los activos del repositorio como referencia. Los originales permanecen intactos. La generación puede reinterpretar detalles fotográficos y añadir texto o elementos menores: no constituyen nuevo contenido aprobado. En la implementación deben usarse los textos originales de `src/locales` y las fotografías originales de `public/img`, manteniendo la composición elegida. La iglesia, el texto «Motril, siempre contigo» y el icono de búsqueda de Memoria revelada son adiciones del generador y no deben introducirse en el producto.

Los prompts exactos y referencias están en los JSON de cada propuesta. Los sidecars mantienen `approved: false` hasta una elección real del usuario. No tomar silencio como aprobación.

## Tras la elección

Registrar la respuesta y aprobar el comp elegido en su sidecar y en el surface brief. La home alternativa debe tener documento, navegación, CSS y animaciones propios; no importar Layout, Header ni Footer principales, ni el script/localStorage del selector de tema. Puede compartir datos y activos. Mantener lectura sin JavaScript y con movimiento reducido. Probar escritorio y móvil, revisar la fidelidad al comp y seguir el cierre de Impeccable después de implementar.

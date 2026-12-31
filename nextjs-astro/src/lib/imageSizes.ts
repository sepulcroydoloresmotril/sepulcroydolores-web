/**
 * Anchos que acepta el optimizador de imágenes (`images.deviceSizes` / `images.imageSizes` en next.config.ts).
 * Única fuente: la usan next.config.ts y photoUtils.ts. Si se pide a `/_next/image` un ancho que no está aquí,
 * Next responde 400 y la imagen no carga.
 */
// Anchos que usaban los widths de Astro, para que los srcset se parezcan.
export const DEVICE_SIZES = [640, 720, 768, 800, 840, 900, 960, 1080, 1200, 1280, 1400, 1920, 2000, 2048, 3840];
export const IMAGE_SIZES = [32, 48, 64, 96, 128, 200, 240, 256, 320, 360, 378, 384, 400, 420, 440, 465, 480, 540];

/** Todos los anchos permitidos, de menor a mayor. */
export const ALLOWED_WIDTHS = [...new Set([...IMAGE_SIZES, ...DEVICE_SIZES])].sort((a, b) => a - b);

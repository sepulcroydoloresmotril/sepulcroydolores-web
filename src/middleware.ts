import { defineMiddleware } from "astro:middleware";
import { isLxxvGatedPath, isLxxvVisible } from "./lib/lxxv";
import { isHiddenPath } from "./lib/hiddenPages";
import { isThemePath, stripTheme, themeResponse } from "./lib/theme";

export const onRequest = defineMiddleware((context, next) => {
//   if (context.url.pathname === "https://sepulcroydoloresmotril.es/bono-feria") {
//     return new Response(null, {
//       status: 302,
//       headers: {
//         Location: "https://buy.stripe.com/eVq3cw6GS9q39KHas47ss05",
//       },
//     });
//   }

  // Theme "Rompedor" (/theme-r/...): misma página y mismas restricciones, con otro diseño.
  const themed = isThemePath(context.url.pathname);
  const pathname = stripTheme(context.url.pathname);
  if (themed) context.locals.theme = "rompedor";
  // Páginas propias del theme, no la copia de otra (src/pages/theme-r/): el generador de publicaciones de Instagram, el TPV de la buñuelada y el manto.
  const ownPage = /^\/theme-r\/(?:instagram|bunuelada|(?:en\/)?manto|manto\/cuadritos)\/?$/.test(context.url.pathname);

  // LXXV oculto: las rutas del aniversario (es y en) responden 404.
  // Páginas ocultas temporalmente (src/lib/hiddenPages.ts): 404 siempre.
  const blocked = isHiddenPath(pathname) || (!isLxxvVisible() && isLxxvGatedPath(pathname));

  if (themed) {
    const page = blocked ? context.rewrite("/404") : ownPage ? next() : next(pathname + context.url.search);
    // Las direcciones antiguas (`redirects` de astro.config.mjs) no se pueden servir desde aquí: se siguen sin prefijo.
    return page.then(themeResponse).catch((error) => {
      console.error(`[theme-r] ${pathname}:`, error);
      return context.redirect(pathname + context.url.search);
    });
  }
  if (blocked) {
    return context.rewrite("/404");
  }

  return next();
});
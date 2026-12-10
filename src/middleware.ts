import { defineMiddleware } from "astro:middleware";
import { isLxxvGatedPath, isLxxvVisible } from "./lib/lxxv";
import { isHiddenPath } from "./lib/hiddenPages";

export const onRequest = defineMiddleware((context, next) => {
//   if (context.url.pathname === "https://sepulcroydoloresmotril.es/bono-feria") {
//     return new Response(null, {
//       status: 302,
//       headers: {
//         Location: "https://buy.stripe.com/eVq3cw6GS9q39KHas47ss05",
//       },
//     });
//   }

  // LXXV oculto: las rutas del aniversario (es y en) responden 404.
  // Páginas ocultas temporalmente (src/lib/hiddenPages.ts): 404 siempre.
  if (isHiddenPath(context.url.pathname) || (!isLxxvVisible() && isLxxvGatedPath(context.url.pathname))) {
    return context.rewrite("/404");
  }

  return next();
});
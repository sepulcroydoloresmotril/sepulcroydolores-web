// Deja el TPV de la buñuelada disponible sin conexión. Su ámbito es /bunuelada o /theme-r/bunuelada: no afecta al resto de la web.
const CACHE = "bunuelada-v1";
const PAGINA = new URL(self.registration.scope).pathname;
const ROMPEDOR = PAGINA.startsWith("/theme-r/");
const FIJOS = [ROMPEDOR ? "/bunuelada-rompedor.webmanifest" : "/bunuelada.webmanifest", "/img/bunuelada/escudo-oscuro.webp", ...(ROMPEDOR ? ["/img/bunuelada/escudo-claro.webp"] : []), "/img/bunuelada/fondo.webp", "/img/bunuelada/icono-180.png", "/img/bunuelada/icono-192.png"];

/** Guarda la página y, siguiendo sus enlaces, todos los scripts, estilos y tipografías que necesita. */
async function guardarTodo() {
	const cache = await caches.open(CACHE);
	const respuesta = await fetch(PAGINA, { cache: "reload" });
	if (!respuesta.ok) throw new Error("No se pudo descargar la página");
	const vistos = new Set();
	const seguir = async (texto, base) => {
		const rutas = [...texto.matchAll(/["'(=]((?:\/_astro\/|\.\/)[\w@.\-]+\.(?:js|css|woff2))/g)].map((m) => new URL(m[1], base).href);
		await Promise.all(
			rutas.map(async (url) => {
				if (vistos.has(url) || !new URL(url).pathname.startsWith("/_astro/")) return;
				vistos.add(url);
				const r = await fetch(url);
				if (!r.ok) throw new Error(`No se pudo descargar ${url}`);
				await cache.put(url, r.clone());
				if (/\.(js|css)$/.test(url)) await seguir(await r.text(), url);
			}),
		);
	};
	await seguir(await respuesta.clone().text(), self.location.origin + PAGINA);
	await cache.addAll(FIJOS);
	// La página se guarda al final: así nunca queda una versión sin sus archivos.
	await cache.put(PAGINA, respuesta);
}

self.addEventListener("install", (e) => e.waitUntil(guardarTodo().then(() => self.skipWaiting())));

self.addEventListener("activate", (e) =>
	e.waitUntil(
		caches
			.keys()
			.then((claves) => Promise.all(claves.filter((c) => c.startsWith("bunuelada-") && c !== CACHE).map((c) => caches.delete(c))))
			.then(() => self.clients.claim()),
	),
);

self.addEventListener("fetch", (e) => {
	const url = new URL(e.request.url);
	if (e.request.method !== "GET" || url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

	if (e.request.mode === "navigate") {
		// Con red, la versión publicada; si tarda o falla, la guardada.
		const red = fetch(e.request);
		e.waitUntil(red.then((r) => (r.ok ? guardarTodo() : undefined)).catch(() => {}));
		const espera = new Promise((_, no) => setTimeout(() => no(new Error("tarda")), 3000));
		e.respondWith(
			Promise.race([red, espera])
				.then((r) => (r.ok ? r : Promise.reject(new Error("fallo"))))
				.catch(async () => (await caches.match(PAGINA)) ?? red),
		);
		return;
	}
	if (url.pathname.startsWith("/_astro/") || FIJOS.includes(url.pathname)) {
		e.respondWith(caches.match(e.request).then((guardado) => guardado ?? fetch(e.request)));
	}
});

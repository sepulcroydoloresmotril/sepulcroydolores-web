// Estado que vive en el dispositivo: ventas propias, pedido en curso y envío al servidor.
import { useEffect, useState } from "preact/hooks";
import { jornadaDe, type Pedido, type Venta } from "@/lib/bunuelada/nucleo";

export type Envio = "pendiente" | "enviada" | "rechazada";
export type VentaLocal = Venta & { envio: Envio; anulada: boolean };

const CLAVE = { ventas: "bunuelada:ventas", pedido: "bunuelada:pedido", puesto: "bunuelada:puesto", entrado: "bunuelada:entrado", cierre: "bunuelada:cierre", dispositivo: "bunuelada:dispositivo" };

function leer<T>(clave: string, defecto: T): T {
	try {
		return JSON.parse(localStorage.getItem(clave) ?? "null") ?? defecto;
	} catch {
		return defecto;
	}
}
const guardar = (clave: string, valor: unknown) => localStorage.setItem(clave, JSON.stringify(valor));

export function nuevoId(): string {
	if (crypto.randomUUID) return crypto.randomUUID();
	return [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function dispositivo(): string {
	let id = leer(CLAVE.dispositivo, "");
	if (!id) guardar(CLAVE.dispositivo, (id = nuevoId()));
	return id;
}

export const leerPuesto = () => leer(CLAVE.puesto, "");
/** Este dispositivo ya entró una vez con el código: puede vender aunque ahora no haya conexión. */
export const haEntrado = () => leer(CLAVE.entrado, false);
export const marcarEntrado = () => guardar(CLAVE.entrado, true);
export const leerPedido = () => leer<Pedido>(CLAVE.pedido, {});
export const guardarPedido = (pedido: Pedido) => guardar(CLAVE.pedido, pedido);

interface Cierre {
	jornada: string;
	/** El responsable ha cerrado la jornada entera. */
	dia: boolean;
	puesto: boolean;
}

/** Qué está cerrado hoy, según lo último que dijo el servidor. */
export function leerCierre(): "jornada" | "puesto" | null {
	const c = leer<Cierre | null>(CLAVE.cierre, null);
	if (!c || c.jornada !== jornadaDe(Date.now())) return null;
	return c.dia ? "jornada" : c.puesto ? "puesto" : null;
}

const avisos = new Set<() => void>();
const avisar = () => avisos.forEach((f) => f());

export const leerVentas = () => leer<VentaLocal[]>(CLAVE.ventas, []);

function guardarVentas(ventas: VentaLocal[]) {
	const limite = Date.now() - 7 * 24 * 3600_000;
	// Las enviadas ya están a salvo en la base de datos; las demás no se borran nunca del dispositivo.
	guardar(CLAVE.ventas, ventas.filter((v) => v.envio !== "enviada" || v.creada > limite));
	avisar();
}

/** Lanza una excepción si el dispositivo no puede guardar: la venta no debe darse por registrada. */
export function registrarVenta(venta: Venta) {
	guardarVentas([...leerVentas(), { ...venta, envio: "pendiente", anulada: false }]);
	void sincronizar();
}

export type Conexion = "conectando" | "al-dia" | "sin-conexion" | "acceso" | "error";
let conexion: Conexion = "conectando";
const ponerConexion = (c: Conexion) => {
	conexion = c;
	avisar();
};

export class ErrorApi extends Error {
	constructor(public codigo: string) {
		super(codigo);
	}
}

export async function api<T = any>(ruta: string, metodo: "GET" | "POST" | "DELETE" = "GET", cuerpo?: unknown, espera = 12_000): Promise<T> {
	let respuesta: Response;
	try {
		respuesta = await fetch(`/api/bunuelada/${ruta}`, {
			method: metodo,
			headers: metodo === "GET" ? undefined : { "Content-Type": "application/json" },
			body: metodo === "GET" ? undefined : JSON.stringify(cuerpo ?? {}),
			signal: AbortSignal.timeout(espera),
		});
	} catch {
		throw new ErrorApi("sin-conexion");
	}
	const datos = await respuesta.json().catch(() => null);
	if (!respuesta.ok || !datos) throw new ErrorApi(datos?.error ?? "servidor");
	return datos;
}

export const MENSAJES: Record<string, string> = {
	"sin-enviar": "Quedan ventas por enviar o no hay conexión. El puesto sigue abierto: inténtalo cuando la luz esté verde.",
	"sin-conexion": "No hay conexión. Inténtalo de nuevo cuando vuelva.",
	"sin-configurar": "Falta configurar la base de datos o los códigos de acceso en el servidor.",
	mal: "El código no es correcto.",
	bloqueado: "Demasiados intentos. Espera cinco minutos.",
	"jornada-cerrada": "La jornada está cerrada. Solo el responsable puede reabrirla.",
	acceso: "La sesión ha caducado. Vuelve a entrar.",
};
export const mensajeDe = (error: unknown) =>
	(error instanceof ErrorApi && MENSAJES[error.codigo]) || "El servidor no ha respondido bien. Inténtalo de nuevo.";

let enCurso: Promise<void> | null = null;
let repetir = false;

export function sincronizar(): Promise<void> {
	if (enCurso) {
		repetir = true;
		return enCurso;
	}
	enCurso = enviar().finally(() => {
		enCurso = null;
		if (repetir) {
			repetir = false;
			void sincronizar();
		}
	});
	return enCurso;
}

async function enviar() {
	if (!haEntrado()) return;
	try {
		for (;;) {
			const pendientes = leerVentas().filter((v) => v.envio === "pendiente");
			const lote = pendientes.slice(0, 100);
			const r = await api<{ puesto: string; aceptadas: string[]; rechazadas: string[]; anuladas: string[]; cierre: Cierre }>("ventas", "POST", {
				dispositivo: dispositivo(),
				pendientes: pendientes.length,
				ventas: lote.map(({ envio: _, anulada: __, ...v }) => v),
			});
			guardar(CLAVE.puesto, r.puesto);
			guardar(CLAVE.cierre, r.cierre);
			const hoy = jornadaDe(Date.now());
			guardarVentas(
				leerVentas().map((v) => ({
					...v,
					envio: r.aceptadas.includes(v.id) ? "enviada" : r.rechazadas.includes(v.id) ? "rechazada" : v.envio,
					anulada: jornadaDe(v.creada) === hoy ? r.anuladas.includes(v.id) : v.anulada,
				})),
			);
			if (pendientes.length <= lote.length) break;
		}
		ponerConexion("al-dia");
	} catch (error) {
		const codigo = error instanceof ErrorApi ? error.codigo : "servidor";
		ponerConexion(codigo === "sin-conexion" ? "sin-conexion" : codigo === "acceso" ? "acceso" : "error");
	}
}

/** Cierra este puesto, pero solo cuando todas sus ventas han llegado al servidor. */
export async function cerrarPuesto() {
	await sincronizar();
	if (conexion !== "al-dia" || leerVentas().some((v) => v.envio === "pendiente")) throw new ErrorApi(conexion === "acceso" ? "acceso" : "sin-enviar");
	await api("puesto", "POST", { accion: "cerrar", dispositivo: dispositivo() });
	await sincronizar();
}

export async function reabrirPuesto(codigo: string) {
	await api("puesto", "POST", { accion: "reabrir", dispositivo: dispositivo(), codigo });
	await sincronizar();
}

/** Ventas de este dispositivo y estado del envío, siempre al día. */
export function useVentas() {
	const [, refrescar] = useState(0);
	useEffect(() => {
		const f = () => refrescar((n) => n + 1);
		const visible = () => document.visibilityState === "visible" && void sincronizar();
		avisos.add(f);
		addEventListener("storage", f);
		addEventListener("online", visible);
		document.addEventListener("visibilitychange", visible);
		const reloj = setInterval(visible, 20_000);
		void sincronizar();
		return () => {
			avisos.delete(f);
			removeEventListener("storage", f);
			removeEventListener("online", visible);
			document.removeEventListener("visibilitychange", visible);
			clearInterval(reloj);
		};
	}, []);
	const ventas = leerVentas();
	return { ventas, conexion, cierre: leerCierre(), pendientes: ventas.filter((v) => v.envio === "pendiente").length };
}

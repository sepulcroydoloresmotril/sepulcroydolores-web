// Cálculos del TPV de la buñuelada. Todos los importes van en céntimos (enteros).

export interface Producto {
	id: string;
	nombre: string;
	detalle?: string;
	precio: number;
	grupo: "Buñuelos" | "Bebidas";
	/** Buñuelos que contiene cada unidad vendida. */
	bunuelos: number;
}

export const PRODUCTOS: Producto[] = [
	{ id: "bunuelo-1", nombre: "1 buñuelo", detalle: "Unidad", precio: 100, grupo: "Buñuelos", bunuelos: 1 },
	{ id: "bunuelo-6", nombre: "6 buñuelos", detalle: "Bandeja de 6", precio: 500, grupo: "Buñuelos", bunuelos: 6 },
	{ id: "chocolate", nombre: "Chocolate", precio: 150, grupo: "Bebidas", bunuelos: 0 },
	{ id: "cafe", nombre: "Café", precio: 150, grupo: "Bebidas", bunuelos: 0 },
	{ id: "batido", nombre: "Batido", precio: 150, grupo: "Bebidas", bunuelos: 0 },
	{ id: "agua", nombre: "Agua", precio: 100, grupo: "Bebidas", bunuelos: 0 },
	{ id: "refresco", nombre: "Refresco", precio: 200, grupo: "Bebidas", bunuelos: 0 },
];

const POR_ID = new Map(PRODUCTOS.map((p) => [p.id, p]));
export const producto = (id: string) => POR_ID.get(id);

/** Datáfonos de la buñuelada. Hasta anotar el cierre de todos no se dice si cuadran. */
export const DATAFONOS = 2;

export type Pago = "efectivo" | "tarjeta";
export type Pedido = Record<string, number>;

export interface Linea {
	id: string;
	n: number;
	precio: number;
}

export interface Venta {
	id: string;
	dispositivo: string;
	creada: number;
	lineas: Linea[];
	total: number;
	pago: Pago;
	entregado: number;
	cambio: number;
	/** Lo que el cliente deja en el bote. No es venta: va aparte del total. */
	bote: number;
}

export interface VentaRegistrada extends Venta {
	/** "Puesto 1", "Puesto 2"… Lo asigna el servidor. */
	puesto: string;
	anulada: boolean;
}

/** Gasto pagado con la caja, o total del cierre de un datáfono. */
export interface Gasto {
	id: string;
	concepto: string;
	importe: number;
	creado: number;
	/** 1 si tiene guardada la foto del ticket. */
	foto?: number;
}

export interface Caja {
	fondo: number;
	/** null mientras no se haya contado el efectivo. */
	contado: number | null;
}

const formato = new Intl.NumberFormat("es-ES", { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: true });
export const euros = (centimos: number) => `${formato.format(centimos / 100)} €`;

/** "12,5" o "12.50" a céntimos; null si no es un importe válido. */
export function leerImporte(texto: string): number | null {
	const limpio = texto.trim().replace(/\s|€/g, "").replace(".", ",");
	if (!/^\d{1,5}(,\d{0,2})?$/.test(limpio)) return null;
	const [enteros, decimales = ""] = limpio.split(",");
	return Number(enteros) * 100 + Number(decimales.padEnd(2, "0"));
}

export const lineasDe = (pedido: Pedido): Linea[] =>
	PRODUCTOS.filter((p) => pedido[p.id] > 0).map((p) => ({ id: p.id, n: pedido[p.id], precio: p.precio }));

export const totalDe = (lineas: Linea[]) => lineas.reduce((suma, l) => suma + l.n * l.precio, 0);

const PIEZAS = [5000, 2000, 1000, 500, 200, 100, 50, 20, 10, 5, 2, 1];

/** Billetes y monedas con los que devolver un cambio, de mayor a menor. */
export function desglose(cambio: number): { valor: number; n: number }[] {
	let resto = cambio;
	return PIEZAS.flatMap((valor) => {
		const n = Math.floor(resto / valor);
		resto -= n * valor;
		return n > 0 ? [{ valor, n }] : [];
	});
}

const dia = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" });
const hora = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", hourCycle: "h23" });
const horaMinuto = new Intl.DateTimeFormat("es-ES", { timeZone: "Europe/Madrid", hour: "2-digit", minute: "2-digit", hourCycle: "h23" });

/** Jornada (AAAA-MM-DD) en hora peninsular. */
export const jornadaDe = (ms: number) => dia.format(ms);
export const horaDe = (ms: number) => horaMinuto.format(ms);
export const esJornada = (texto: unknown): texto is string => typeof texto === "string" && /^\d{4}-\d{2}-\d{2}$/.test(texto);

const entero = (v: unknown, min = 0, max = 10_000_000_000_000): v is number => Number.isSafeInteger(v) && (v as number) >= min && (v as number) <= max;
const texto = (v: unknown, max: number): v is string => typeof v === "string" && v.trim().length > 0 && v.length <= max;

/** Comprueba que una venta recibida cuadra antes de guardarla. */
export function ventaValida(v: any): v is Venta {
	if (!v || !texto(v.id, 64) || !texto(v.dispositivo, 64) || !entero(v.creada, 1)) return false;
	if (!Array.isArray(v.lineas) || v.lineas.length === 0 || v.lineas.length > PRODUCTOS.length) return false;
	if (!v.lineas.every((l: any) => l && POR_ID.has(l.id) && entero(l.n, 1, 999) && entero(l.precio, 1, 100_000))) return false;
	if (v.total !== totalDe(v.lineas)) return false;
	if (!entero(v.entregado) || !entero(v.cambio)) return false;
	if (!entero(v.bote, 0, 1_000_000)) return false;
	if (v.pago !== "efectivo" && v.pago !== "tarjeta") return false;
	return v.entregado === v.total + v.bote + v.cambio && (v.pago === "efectivo" || v.cambio === 0);
}

export function resumir(todas: VentaRegistrada[], gastos: Gasto[], caja: Caja, datafonos: Gasto[] = []) {
	const ventas = todas.filter((v) => !v.anulada);
	const suma = (lista: Venta[]) => lista.reduce((s, v) => s + v.total, 0);
	const total = suma(ventas);
	const efectivo = suma(ventas.filter((v) => v.pago === "efectivo"));
	const botes = (pago: Pago) => ventas.reduce((s, v) => s + (v.pago === pago ? v.bote : 0), 0);
	const boteEfectivo = botes("efectivo");
	const boteTarjeta = botes("tarjeta");
	const bote = boteEfectivo + boteTarjeta;

	const porProducto = PRODUCTOS.map((p) => {
		const lineas = ventas.flatMap((v) => v.lineas).filter((l) => l.id === p.id);
		return { producto: p, unidades: lineas.reduce((s, l) => s + l.n, 0), importe: totalDe(lineas) };
	});

	const agrupar = (clave: (v: VentaRegistrada) => string) => {
		const grupos = new Map<string, { clave: string; tickets: number; importe: number }>();
		for (const v of ventas) {
			const k = clave(v);
			const g = grupos.get(k) ?? { clave: k, tickets: 0, importe: 0 };
			g.tickets++;
			g.importe += v.total;
			grupos.set(k, g);
		}
		return [...grupos.values()].sort((a, b) => a.clave.localeCompare(b.clave, "es", { numeric: true }));
	};

	const conAmbos = ventas.filter((v) => {
		const grupos = new Set(v.lineas.map((l) => producto(l.id)?.grupo));
		return grupos.size > 1;
	}).length;
	const articulos = porProducto.reduce((s, p) => s + p.unidades, 0);
	const totalGastos = gastos.reduce((s, g) => s + g.importe, 0);
	const esperado = caja.fondo + efectivo + boteEfectivo - totalGastos;
	const diferencia = caja.contado === null ? null : caja.contado - esperado;
	const esperadoTarjeta = total - efectivo + boteTarjeta;
	const contadoTarjeta = datafonos.length >= DATAFONOS ? datafonos.reduce((s, d) => s + d.importe, 0) : null;
	const diferenciaTarjeta = contadoTarjeta === null ? (esperadoTarjeta || datafonos.length ? null : 0) : contadoTarjeta - esperadoTarjeta;
	const porHora = agrupar((v) => hora.format(v.creada).padStart(2, "0"));

	return {
		total,
		tickets: ventas.length,
		anuladas: todas.length - ventas.length,
		ticketMedio: ventas.length ? Math.round(total / ventas.length) : 0,
		ventaMayor: ventas.reduce((m, v) => Math.max(m, v.total), 0),
		articulos,
		articulosPorTicket: ventas.length ? articulos / ventas.length : 0,
		bunuelos: porProducto.reduce((s, p) => s + p.unidades * p.producto.bunuelos, 0),
		bebidas: porProducto.reduce((s, p) => s + (p.producto.grupo === "Bebidas" ? p.unidades : 0), 0),
		conAmbos: ventas.length ? conAmbos / ventas.length : 0,
		porProducto,
		porHora,
		horaPunta: porHora.reduce<(typeof porHora)[number] | null>((m, h) => (!m || h.importe > m.importe ? h : m), null),
		porPuesto: agrupar((v) => v.puesto),
		efectivo,
		tarjeta: total - efectivo,
		gastos: totalGastos,
		bote,
		boteEfectivo,
		boteTarjeta,
		neto: total + bote - totalGastos,
		esperado,
		diferencia,
		esperadoTarjeta,
		contadoTarjeta,
		/** null si hay cobros con tarjeta y falta anotar los datáfonos. */
		diferenciaTarjeta,
		/** Lo que falta en un sitio sobra en el otro: una venta registrada con la forma de pago equivocada. */
		pagoCruzado: Boolean(diferencia) && diferencia === -(diferenciaTarjeta ?? 0),
	};
}

/** CSV con punto y coma y coma decimal, que Excel y Numbers abren bien en español. */
export function aCSV(ventas: VentaRegistrada[]): string {
	// El apóstrofo evita que una hoja de cálculo ejecute como fórmula un texto escrito a mano.
	const celda = (v: string | number) => {
		const t = typeof v === "string" && /^[=+\-@\t\r]/.test(v) ? `'${v}` : String(v);
		return /[";\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t;
	};
	const importe = (c: number) => (c / 100).toFixed(2).replace(".", ",");
	const filas: (string | number)[][] = [
		["Fecha", "Hora", "Puesto", "Estado", "Pago", ...PRODUCTOS.map((p) => p.nombre), "Total", "Pagado", "Cambio", "Bote", "Ticket"],
		...ventas.map((v) => [
			jornadaDe(v.creada),
			horaDe(v.creada),
			v.puesto,
			v.anulada ? "Anulada" : "Válida",
			v.pago === "efectivo" ? "Efectivo" : "Tarjeta",
			...PRODUCTOS.map((p) => v.lineas.find((l) => l.id === p.id)?.n ?? 0),
			importe(v.total),
			importe(v.entregado),
			importe(v.cambio),
			importe(v.bote),
			v.id,
		]),
	];
	return "\uFEFF" + filas.map((f) => f.map(celda).join(";")).join("\r\n");
}

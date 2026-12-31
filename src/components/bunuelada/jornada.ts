import { useCallback, useEffect, useState } from "preact/hooks";
import type { Caja, Gasto, VentaRegistrada } from "@/lib/bunuelada/nucleo";
import { api, ErrorApi, mensajeDe } from "./cliente";

export interface Jornada {
	ventas: VentaRegistrada[];
	gastos: Gasto[];
	/** Total del cierre de cada datáfono. */
	datafonos: Gasto[];
	caja: Caja;
	puestos: { dispositivo: string; puesto: string; visto: number; pendientes: number; cerrado: number | null }[];
	/** Hora a la que se cerró la jornada; null si sigue abierta. */
	cierre: number | null;
	/** Ventas recibidas después del cierre, todavía sin sumar. */
	tardias: { n: number; total: number };
	fechas: string[];
}

/** Datos de toda la jornada, refrescados cada pocos segundos mientras la pantalla está a la vista. */
export function useJornada(fecha: string, activa: boolean, alCaducar: () => void) {
	const [datos, setDatos] = useState<{ fecha: string; jornada: Jornada; leido: number } | null>(null);
	const [error, setError] = useState("");
	const [vuelta, setVuelta] = useState(0);

	useEffect(() => {
		if (!activa) return;
		let viva = true;
		const cargar = async () => {
			if (document.visibilityState !== "visible") return;
			try {
				const jornada = await api<Jornada>(`jornada?fecha=${fecha}`);
				if (!viva) return;
				setDatos({ fecha, jornada, leido: Date.now() });
				setError("");
			} catch (fallo) {
				if (!viva) return;
				if (fallo instanceof ErrorApi && fallo.codigo === "acceso") alCaducar();
				setError(mensajeDe(fallo));
			}
		};
		void cargar();
		const reloj = setInterval(cargar, 10_000);
		document.addEventListener("visibilitychange", cargar);
		return () => {
			viva = false;
			clearInterval(reloj);
			document.removeEventListener("visibilitychange", cargar);
		};
	}, [fecha, activa, vuelta]);

	/** Envía una operación y vuelve a leer la jornada. Devuelve el mensaje de error, o "" si ha ido bien. */
	const operar = useCallback(async (cuerpo: object): Promise<string> => {
		try {
			await api("jornada", "POST", cuerpo, "foto" in cuerpo && cuerpo.foto ? 40_000 : undefined);
			setVuelta((n) => n + 1);
			return "";
		} catch (fallo) {
			if (fallo instanceof ErrorApi && fallo.codigo === "acceso") alCaducar();
			return mensajeDe(fallo);
		}
	}, []);

	const actual = datos?.fecha === fecha ? datos : null;
	const reabrir = useCallback(async (codigo: string) => {
		await api("jornada", "POST", { accion: "reabrir-jornada", fecha, codigo });
		setVuelta((n) => n + 1);
	}, [fecha]);

	return { reabrir, jornada: actual?.jornada ?? null, leido: actual?.leido ?? 0, error, operar };
}

import { useState } from "preact/hooks";
import { euros } from "@/lib/bunuelada/nucleo";
import { Acceso } from "./Acceso";
import { Dialogo } from "./Dialogo";
import { cerrarPuesto, mensajeDe, reabrirPuesto, type VentaLocal } from "./cliente";

function Resumen({ ventas }: { ventas: VentaLocal[] }) {
	const validas = ventas.filter((v) => !v.anulada);
	const suma = (pago: string) => validas.filter((v) => v.pago === pago).reduce((s, v) => s + v.total, 0);
	const efectivo = suma("efectivo");
	const tarjeta = suma("tarjeta");
	const bote = validas.reduce((s, v) => s + (v.bote || 0), 0);
	return (
		<table>
			<tbody>
				<tr><td>Ventas</td><td class="num">{validas.length}</td></tr>
				<tr><td>Efectivo</td><td class="num">{euros(efectivo)}</td></tr>
				<tr><td>Tarjeta</td><td class="num">{euros(tarjeta)}</td></tr>
				{bote > 0 && <tr><td>Bote</td><td class="num">{euros(bote)}</td></tr>}
			</tbody>
			<tfoot><tr><td>Total del puesto</td><td class="num">{euros(efectivo + tarjeta + bote)}</td></tr></tfoot>
		</table>
	);
}

export function CerrarPuesto({ puesto, ventas, alCerrar }: { puesto: string; ventas: VentaLocal[]; alCerrar: () => void }) {
	const [error, setError] = useState("");
	const [enviando, setEnviando] = useState(false);
	const confirmar = async () => {
		setEnviando(true);
		setError("");
		try {
			await cerrarPuesto();
			alCerrar();
		} catch (fallo) {
			setError(mensajeDe(fallo));
			setEnviando(false);
		}
	};
	return (
		<Dialogo titulo={`Cerrar ${puesto}`} clase="dialogo-corto" alCerrar={alCerrar}>
			<div class="formulario">
				<Resumen ventas={ventas} />
				<p class="nota">Este dispositivo dejará de vender. Para reabrirlo hará falta el código de acceso.</p>
				{error && <p class="error" role="alert">{error}</p>}
				<button type="button" class="boton-principal" disabled={enviando} onClick={confirmar}>{enviando ? "Cerrando…" : "Cerrar puesto"}</button>
			</div>
		</Dialogo>
	);
}

export function PuestoCerrado({ puesto, cierre, ventas }: { puesto: string; cierre: "jornada" | "puesto"; ventas: VentaLocal[] }) {
	const [pidiendo, setPidiendo] = useState(false);
	return (
		<div class="cerrado">
			<section class="panel">
				<h1>{cierre === "jornada" ? "Jornada cerrada" : `${puesto} cerrado`}</h1>
				<p>{cierre === "jornada" ? "El responsable ha cerrado la jornada. Ya no se puede vender." : "Este dispositivo ha terminado su turno."}</p>
				<Resumen ventas={ventas} />
				{cierre === "puesto" && <button type="button" class="boton-secundario" onClick={() => setPidiendo(true)}>Reabrir puesto</button>}
			</section>
			{pidiendo && <Acceso rol="puesto" titulo="Reabrir puesto" enviar={reabrirPuesto} alEntrar={() => setPidiendo(false)} alCerrar={() => setPidiendo(false)} />}
		</div>
	);
}

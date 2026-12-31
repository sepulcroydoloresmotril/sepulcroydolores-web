import type { ComponentChildren } from "preact";
import { useEffect, useRef, useState } from "preact/hooks";
import { aCSV, DATAFONOS, euros, horaDe, jornadaDe, leerImporte, resumir } from "@/lib/bunuelada/nucleo";
import { Acceso } from "./Acceso";
import { CabeceraPapel } from "./CabeceraPapel";
import { Dialogo } from "./Dialogo";
import { nuevoId } from "./cliente";
import { reducirFoto } from "./foto";
import type { Jornada } from "./jornada";

type Operar = (cuerpo: object) => Promise<string>;

const uno = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 });
const porcentaje = (parte: number, total: number) => (total ? `${Math.round((parte / total) * 100)} %` : "0 %");
const enCampo = (c: number | null) => (c === null ? "" : (c / 100).toFixed(2).replace(".", ","));

/** Importe que se guarda al salir del campo y no se pisa mientras se escribe. */
function CampoImporte({ etiqueta, valor, vacio, fijo, guardar }: { fijo: boolean; etiqueta: string; valor: number | null; vacio: boolean; guardar: (v: number | null) => Promise<string> }) {
	const [texto, setTexto] = useState(enCampo(valor));
	const [editando, setEditando] = useState(false);
	const [error, setError] = useState("");
	useEffect(() => {
		if (!editando && !error) setTexto(enCampo(valor));
	}, [valor, editando]);
	const salir = async () => {
		const limpio = texto.trim();
		const nuevo = limpio ? leerImporte(limpio) : vacio ? null : 0;
		if (limpio && nuevo === null) {
			setError("Escribe un importe como 50 o 50,00.");
			setEditando(false);
			return;
		}
		setError(nuevo === valor ? "" : await guardar(nuevo));
		setEditando(false);
	};
	return (
		<label>
			{etiqueta}
			<input
				inputMode="decimal"
				disabled={fijo}
				value={texto}
				placeholder={vacio ? "Sin contar" : "0,00"}
				onFocus={() => setEditando(true)}
				onInput={(e) => setTexto(e.currentTarget.value)}
				onBlur={salir}
				onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
			/>
			{error && <small class="error" role="alert">{error}</small>}
		</label>
	);
}

/** Abre la cámara o la galería. En iPhone y iPad el sistema deja elegir. */
function BotonFoto({ texto, nombre, clase, ocupado, campo: externo, alElegir }: { campo?: { current: HTMLInputElement | null }; texto: string; nombre: string; clase: string; ocupado: boolean; alElegir: (archivo: File) => void }) {
	const propio = useRef<HTMLInputElement>(null);
	const campo = externo ?? propio;
	return (
		<>
			<button type="button" class={clase} disabled={ocupado} aria-label={nombre} onClick={() => campo.current?.click()}>{texto}</button>
			<input
				ref={campo}
				type="file"
				accept="image/*"
				hidden
				onChange={(e) => {
					const archivo = e.currentTarget.files?.[0];
					e.currentTarget.value = ""; // permite elegir otra vez la misma foto
					if (archivo) alElegir(archivo);
				}}
			/>
		</>
	);
}

const TEXTOS = {
	gasto: { titulo: "Gastos en efectivo", vacio: "Sin gastos anotados.", campo: "Concepto", ejemplo: "Ej. aceite", papel: "ticket", quitar: "el gasto" },
	datafono: { titulo: "Cierre de datáfonos", vacio: "Saca el cierre de cada datáfono y anota su total.", campo: "Datáfono", ejemplo: "", papel: "comprobante", quitar: "el cierre de" },
};

/** Lista de importes con la foto de su justificante: gastos de la caja o cierres de los datáfonos. */
function Apuntes({ tipo, jornada, fecha, operar, children }: { tipo: keyof typeof TEXTOS; jornada: Jornada; fecha: string; operar: Operar; children?: ComponentChildren }) {
	const t = TEXTOS[tipo];
	const lista = tipo === "gasto" ? jornada.gastos : jornada.datafonos;
	const [concepto, setConcepto] = useState("");
	const [importe, setImporte] = useState("");
	const [error, setError] = useState("");
	const [enviando, setEnviando] = useState(false);
	const [foto, setFoto] = useState("");
	const [sinTicket, setSinTicket] = useState(false);
	const campoFoto = useRef<HTMLInputElement>(null);
	// Se ha pulsado "Añadir" sin foto: al elegirla, el gasto se guarda solo.
	const guardarAlElegir = useRef(false);
	const [viendo, setViendo] = useState<{ id: string; concepto: string; version: number } | null>(null);
	// Se conserva hasta que el gasto se guarda: reintentar un envío dudoso no lo duplica.
	const idNuevo = useRef(nuevoId());
	const conFoto = async (archivo: File, usar: (foto: string) => unknown) => {
		setEnviando(true);
		setError("");
		try {
			await usar(await reducirFoto(archivo));
		} catch {
			setError("No se ha podido leer la foto. Prueba con otra.");
		}
		setEnviando(false);
	};
	const cambiarFoto = (id: string, archivo: File) =>
		conFoto(archivo, async (nueva) => {
			const fallo = await operar({ accion: "foto", id, foto: nueva });
			setError(fallo);
			setViendo((v) => (v && !fallo ? { ...v, version: v.version + 1 } : null));
		});
	// Los datáfonos se numeran solos si no se les pone nombre.
	const numeros = lista.map((g) => Number(/^Datáfono (\d+)$/.exec(g.concepto)?.[1] ?? 0));
	const siguiente = `Datáfono ${[1, 2, 3, 4, 5].find((n) => !numeros.includes(n))}`;
	const guardar = async (ticket: string) => {
		const centimos = leerImporte(importe);
		const nombre = concepto.trim() || (tipo === "datafono" ? siguiente : "");
		if (tipo === "gasto" && (!nombre || !centimos)) return setError("Indica el concepto y un importe mayor que cero.");
		if (centimos === null) return setError("Escribe el total del cierre, como 85 o 85,50.");
		if (!ticket && !sinTicket) {
			setError(`Falta la foto del ${t.papel}. Si no lo tienes, marca "No hay ${t.papel}".`);
			guardarAlElegir.current = true;
			campoFoto.current?.click();
			return;
		}
		setEnviando(true);
		const fallo = await operar({ accion: tipo, id: idNuevo.current, fecha, concepto: nombre, importe: centimos, ...(sinTicket ? { sinTicket: true } : { foto: ticket }) });
		setEnviando(false);
		setError(fallo);
		if (!fallo) {
			setConcepto("");
			setImporte("");
			setFoto("");
			setSinTicket(false);
			idNuevo.current = nuevoId();
		}
	};
	const quitar = async (id: string, nombre: string) => {
		if (confirm(`¿Quitar ${t.quitar} "${nombre}"?`)) setError(await operar({ accion: "quitar-gasto", id }));
	};
	return (
		<section class={`panel ${tipo === "gasto" ? "a-segunda" : ""}`}>
			<h2>{t.titulo}</h2>
			<table>
				<tbody>
					{lista.map((g) => (
						<tr key={g.id}>
							<td>
								{g.concepto}
								{!g.foto && <small class="sin-ticket">Sin {t.papel}</small>}
								<div class="no-imprimir">
									{g.foto ? (
										<button type="button" class="boton-texto" aria-label={`Ver ${t.papel} de ${g.concepto}`} onClick={() => setViendo({ id: g.id, concepto: g.concepto, version: 0 })}>Ver {t.papel}</button>
									) : (
										!jornada.cierre && <BotonFoto texto="Añadir foto" nombre={`Añadir foto del ${t.papel} de ${g.concepto}`} clase="boton-texto" ocupado={enviando} alElegir={(a) => cambiarFoto(g.id, a)} />
									)}
								</div>
							</td>
							<td class="num">{euros(g.importe)}</td>
							<td class="accion no-imprimir">
								{!jornada.cierre && <button type="button" class="boton-texto" onClick={() => quitar(g.id, g.concepto)} aria-label={`Quitar ${g.concepto}`}>Quitar</button>}
							</td>
						</tr>
					))}
				</tbody>
			</table>
			{!lista.length && <p class={`vacio-texto ${tipo === "datafono" ? "no-imprimir" : ""}`}>{t.vacio}</p>}
			{!jornada.cierre && (tipo === "gasto" || lista.length < DATAFONOS) && <form class="gasto-nuevo no-imprimir" onSubmit={(e) => { e.preventDefault(); void guardar(foto); }}>
				<label>
					{t.campo}
					<input value={concepto} onInput={(e) => setConcepto(e.currentTarget.value)} placeholder={t.ejemplo || siguiente} maxLength={80} />
				</label>
				<label>
					Importe
					<input value={importe} onInput={(e) => setImporte(e.currentTarget.value)} placeholder="0,00" inputMode="decimal" />
				</label>
				<div class="gasto-foto">
					{!sinTicket && foto && <img src={`data:image/jpeg;base64,${foto}`} alt={`Foto del ${t.papel} que se va a guardar`} />}
					{!sinTicket && <BotonFoto campo={campoFoto} texto={foto ? "Cambiar foto" : `Foto del ${t.papel}`} nombre={foto ? `Cambiar foto del ${t.papel}` : `Foto del ${t.papel}`} clase="boton-secundario" ocupado={enviando} alElegir={(a) => conFoto(a, (nueva) => {
						setFoto(nueva);
						const seguir = guardarAlElegir.current;
						guardarAlElegir.current = false;
						if (seguir) return guardar(nueva);
					})} />}
					<label class="casilla">
						<input type="checkbox" checked={sinTicket} onChange={(e) => { setSinTicket(e.currentTarget.checked); setFoto(""); setError(""); guardarAlElegir.current = false; }} />
						No hay {t.papel}
					</label>
				</div>
				<button class="boton-secundario" disabled={enviando}>{enviando ? "Un momento…" : "Añadir"}</button>
			</form>}
			{error && <p class="error" role="alert">{error}</p>}
			{children}
			{viendo && (
				<Dialogo titulo={viendo.concepto} alCerrar={() => setViendo(null)}>
					<div class="ticket">
						<img src={`/api/bunuelada/foto?gasto=${encodeURIComponent(viendo.id)}&v=${viendo.version}`} alt={`Foto del ${t.papel} de ${viendo.concepto}`} />
						{!jornada.cierre && <BotonFoto texto="Cambiar foto" nombre="Cambiar foto" clase="boton-secundario" ocupado={enviando} alElegir={(a) => cambiarFoto(viendo.id, a)} />}
					</div>
				</Dialogo>
			)}
		</section>
	);
}

function Puestos({ jornada, fecha, operar }: { jornada: Jornada; fecha: string; operar: Operar }) {
	const [error, setError] = useState("");
	const [ocupado, setOcupado] = useState(false);
	const cambiar = async (p: Jornada["puestos"][number]) => {
		const aviso = p.pendientes > 0 ? ` Tiene ${p.pendientes} sin enviar: se sumarán cuando recupere la conexión.` : "";
		if (!p.cerrado && !confirm(`¿Cerrar ${p.puesto}? Dejará de vender.${aviso}`)) return;
		setOcupado(true);
		setError(await operar({ accion: p.cerrado ? "reabrir-puesto" : "cerrar-puesto", fecha, dispositivo: p.dispositivo }));
		setOcupado(false);
	};
	return (
		<section class="panel panel-puestos no-imprimir">
			<h2>Puestos de la jornada</h2>
			<table>
				<tbody>
					{jornada.puestos.map((p) => {
						const cerrado = p.cerrado ?? jornada.cierre;
						return (
							<tr key={p.dispositivo}>
								<td>{p.puesto}{p.pendientes > 0 && <small class="error"> {p.pendientes} sin enviar</small>}</td>
								<td class="num">{cerrado ? `Cerrado a las ${horaDe(cerrado)}` : "Abierto"}</td>
								{!jornada.cierre && (
									<td class="accion">
										<button type="button" class="boton-texto" disabled={ocupado} aria-label={`${p.cerrado ? "Reabrir" : "Cerrar"} ${p.puesto}`} onClick={() => cambiar(p)}>{p.cerrado ? "Reabrir" : "Cerrar"}</button>
									</td>
								)}
							</tr>
						);
					})}
				</tbody>
			</table>
			{error && <p class="error" role="alert">{error}</p>}
		</section>
	);
}

/** Confirma el cierre enseñando lo que queda por resolver. */
function CerrarJornada({ jornada, fecha, operar, diferencia, tarjeta, alCerrar }: { jornada: Jornada; fecha: string; operar: Operar; diferencia: number | null; tarjeta: number | null; alCerrar: () => void }) {
	const [error, setError] = useState("");
	const [enviando, setEnviando] = useState(false);
	const abiertos = jornada.puestos.filter((p) => !p.cerrado).map((p) => p.puesto);
	const sinEnviar = jornada.puestos.filter((p) => p.pendientes > 0).map((p) => p.puesto);
	const confirmar = async () => {
		setEnviando(true);
		const fallo = await operar({ accion: "cerrar-jornada", fecha });
		if (!fallo) return alCerrar();
		setError(fallo);
		setEnviando(false);
	};
	return (
		<Dialogo titulo="Cerrar jornada" clase="dialogo-corto" alCerrar={alCerrar}>
			<div class="formulario">
				<ul class="repaso">
					{abiertos.length > 0 && <li>Se cerrarán también los puestos abiertos: <b>{abiertos.join(", ")}</b>.</li>}
					{sinEnviar.length > 0 && <li class="error">Con ventas sin enviar: {sinEnviar.join(", ")}.</li>}
					<li class={diferencia ? "error" : ""}>{diferencia === null ? "No has anotado el efectivo contado." : diferencia === 0 ? "La caja cuadra." : diferencia > 0 ? `Sobran ${euros(diferencia)} en la caja.` : `Faltan ${euros(-diferencia)} en la caja.`}</li>
					<li class={tarjeta === 0 ? "" : "error"}>{tarjeta === null ? `Falta anotar el cierre de los ${DATAFONOS} datáfonos.` : tarjeta === 0 ? "Los datáfonos cuadran." : tarjeta > 0 ? `Sobran ${euros(tarjeta)} en los datáfonos.` : `Faltan ${euros(-tarjeta)} en los datáfonos.`}</li>
					<li>No se podrá vender, anular ni cambiar la caja. Podrás reabrirla con el PIN.</li>
				</ul>
				{error && <p class="error" role="alert">{error}</p>}
				<button type="button" class="boton-principal" disabled={enviando} onClick={confirmar}>{enviando ? "Cerrando…" : "Cerrar jornada"}</button>
			</div>
		</Dialogo>
	);
}

export function Liquidacion({ jornada, fecha, operar, reabrir, detalle }: { detalle: string; jornada: Jornada; fecha: string; operar: Operar; reabrir: (codigo: string) => Promise<void> }) {
	const [dialogo, setDialogo] = useState<"cerrar" | "reabrir" | null>(null);
	const r = resumir(jornada.ventas, jornada.gastos, jornada.caja, jornada.datafonos);
	const maxHora = Math.max(1, ...r.porHora.map((h) => h.importe));
	const esHoy = fecha === jornadaDe(Date.now());
	const avisos = esHoy && !jornada.cierre ? jornada.puestos.filter((p) => p.pendientes > 0 || (!p.cerrado && Date.now() - p.visto > 3 * 60_000)) : jornada.puestos.filter((p) => p.pendientes > 0);

	const descargar = () => {
		const url = URL.createObjectURL(new Blob([aCSV(jornada.ventas)], { type: "text/csv;charset=utf-8" }));
		const a = Object.assign(document.createElement("a"), { href: url, download: `bunuelada-${fecha}.csv` });
		a.click();
		setTimeout(() => URL.revokeObjectURL(url), 10_000);
	};

	// En papel, con movimiento va en dos páginas. La segunda se compone aparte: Safari no repite cabeceras.
	const dosPaginas = jornada.ventas.length + jornada.gastos.length + jornada.datafonos.length > 0;
	const formas = (
		<section class="panel a-segunda">
			<h2>Formas de pago y puestos</h2>
			<table>
				<tbody>
					<tr><td>Efectivo</td><td class="num">{porcentaje(r.efectivo, r.total)}</td><td class="num">{euros(r.efectivo)}</td></tr>
					<tr><td>Tarjeta</td><td class="num">{porcentaje(r.tarjeta, r.total)}</td><td class="num">{euros(r.tarjeta)}</td></tr>
					{r.boteTarjeta > 0 && <tr><td>Bote con tarjeta</td><td /><td class="num">{euros(r.boteTarjeta)}</td></tr>}
				</tbody>
				<tbody>
					{r.porPuesto.map((p) => (
						<tr key={p.clave}><td>{p.clave}</td><td class="num">{p.tickets} {p.tickets === 1 ? "venta" : "ventas"}</td><td class="num">{euros(p.importe)}</td></tr>
					))}
				</tbody>
			</table>
		</section>
	);
	const resultado = (
		<section class="panel resultado">
			<h2>Resultado</h2>
			<table>
				<tbody>
					<tr><td>Recaudación</td><td class="num">{euros(r.total)}</td></tr>
					<tr><td>Bote</td><td class="num">+ {euros(r.bote)}</td></tr>
					<tr><td>Gastos</td><td class="num">− {euros(r.gastos)}</td></tr>
				</tbody>
				<tfoot><tr><td>Beneficio</td><td class="num">{euros(r.neto)}</td></tr></tfoot>
			</table>
		</section>
	);

	return (
		<>
			{jornada.cierre && (
				<div class="aviso aviso-cierre">
					<p>
						<b>Jornada cerrada a las {horaDe(jornada.cierre)}.</b>
						{jornada.tardias.n > 0 && ` Después ${jornada.tardias.n === 1 ? "ha llegado 1 venta" : `han llegado ${jornada.tardias.n} ventas`} por ${euros(jornada.tardias.total)}, sin sumar aquí. Reabre la jornada para incluirlas.`}
					</p>
					<button type="button" class="boton-secundario no-imprimir" onClick={() => setDialogo("reabrir")}>Reabrir jornada</button>
				</div>
			)}
			{avisos.length > 0 && (
				<div class="aviso">
					<b>Antes de cerrar, comprueba estos puestos.</b> Podrían tener ventas sin enviar:
					<ul>
						{avisos.map((p) => (
							<li key={p.dispositivo}>
								{p.puesto}: última conexión a las {horaDe(p.visto)}
								{p.pendientes > 0 && `, ${p.pendientes} sin enviar`}
							</li>
						))}
					</ul>
				</div>
			)}

			<dl class="cifras">
				<div class="cifra-principal"><dt>Recaudación</dt><dd>{euros(r.total)}</dd>{r.bote > 0 && <small>Más {euros(r.bote)} de bote</small>}</div>
				<div><dt>Ventas</dt><dd>{r.tickets}</dd><small>{r.anuladas} anuladas</small></div>
				<div><dt>Ticket medio</dt><dd>{euros(r.ticketMedio)}</dd><small>El mayor, {euros(r.ventaMayor)}</small></div>
				<div><dt>Buñuelos</dt><dd>{r.bunuelos}</dd><small>Contando los de las bandejas</small></div>
				<div><dt>Bebidas</dt><dd>{r.bebidas}</dd></div>
				<div><dt>Artículos por venta</dt><dd>{uno.format(r.articulosPorTicket)}</dd></div>
				<div><dt>Buñuelos y bebida juntos</dt><dd>{porcentaje(r.conAmbos, 1)}</dd><small>De las ventas</small></div>
				<div><dt>Hora de más venta</dt><dd>{r.horaPunta ? `${r.horaPunta.clave}:00` : "-"}</dd>{r.horaPunta && <small>{euros(r.horaPunta.importe)}</small>}</div>
			</dl>

			<div class={`paneles ${dosPaginas ? "en-dos-paginas" : ""}`}>
				<div class="columna">
					<section class="panel">
						<h2>Ventas por producto</h2>
						<table>
							<thead><tr><th>Producto</th><th class="num">Uds.</th><th class="num">Importe</th><th class="num">%</th></tr></thead>
							<tbody>
								{r.porProducto.map((p) => (
									<tr key={p.producto.id}>
										<td>{p.producto.nombre}</td>
										<td class="num">{p.unidades}</td>
										<td class="num">{euros(p.importe)}</td>
										<td class="num">{porcentaje(p.importe, r.total)}</td>
									</tr>
								))}
							</tbody>
							<tfoot><tr><td>Total</td><td class="num">{r.articulos}</td><td class="num">{euros(r.total)}</td><td /></tr></tfoot>
						</table>
					</section>

					<section class="panel">
						<h2>Ventas por hora</h2>
						{r.porHora.length ? (
							<table class="horas">
								<tbody>
									{r.porHora.map((h) => (
										<tr key={h.clave}>
											<th scope="row">{h.clave}:00</th>
											<td class="horas-barra"><span style={{ width: `${(h.importe / maxHora) * 100}%` }} /></td>
											<td class="num">{h.tickets}</td>
											<td class="num">{euros(h.importe)}</td>
										</tr>
									))}
								</tbody>
							</table>
						) : (
							<p class="vacio-texto">Sin ventas todavía.</p>
						)}
					</section>

					{formas}

					{jornada.puestos.length > 0 && <Puestos jornada={jornada} fecha={fecha} operar={operar} />}

					{resultado}
				</div>

				<div class="columna">
					<section class="panel">
						<h2>Arqueo de caja</h2>
						<div class="arqueo-campos no-imprimir">
							<CampoImporte key={`f${fecha}`} etiqueta="Fondo inicial" fijo={Boolean(jornada.cierre)} valor={jornada.caja.fondo} vacio={false} guardar={(v) => operar({ accion: "fondo", fecha, importe: v ?? 0 })} />
							<CampoImporte key={`c${fecha}`} etiqueta="Efectivo contado" fijo={Boolean(jornada.cierre)} valor={jornada.caja.contado} vacio guardar={(v) => operar({ accion: "contado", fecha, importe: v })} />
						</div>
						<table>
							<tbody>
								<tr><td>Fondo inicial</td><td class="num">{euros(jornada.caja.fondo)}</td></tr>
								<tr><td>Ventas en efectivo</td><td class="num">+ {euros(r.efectivo)}</td></tr>
								{r.boteEfectivo > 0 && <tr><td>Bote en efectivo</td><td class="num">+ {euros(r.boteEfectivo)}</td></tr>}
								<tr><td>Gastos en efectivo</td><td class="num">− {euros(r.gastos)}</td></tr>
							</tbody>
							<tfoot><tr><td>Debe haber en caja</td><td class="num">{euros(r.esperado)}</td></tr>{jornada.caja.contado !== null && <tr class="solo-papel"><td>Efectivo contado</td><td class="num">{euros(jornada.caja.contado)}</td></tr>}</tfoot>
						</table>
						<p class={`diferencia ${r.diferencia === null ? "" : r.diferencia === 0 ? "cuadra" : "descuadra"}`}>
							{r.diferencia === null ? "Cuenta el efectivo para ver si cuadra." : r.diferencia === 0 ? "La caja cuadra." : r.diferencia > 0 ? `Sobran ${euros(r.diferencia)}` : `Faltan ${euros(-r.diferencia)}`}
						</p>
					</section>

					<Apuntes key={`d${fecha}`} tipo="datafono" jornada={jornada} fecha={fecha} operar={operar}>
						<table class="datafonos-cuenta">
							<tbody>
								<tr><td>Ventas con tarjeta</td><td class="num">{euros(r.tarjeta)}</td></tr>
								{r.boteTarjeta > 0 && <tr><td>Bote con tarjeta</td><td class="num">+ {euros(r.boteTarjeta)}</td></tr>}
							</tbody>
							<tfoot><tr><td>Deben sumar los datáfonos</td><td class="num">{euros(r.esperadoTarjeta)}</td></tr></tfoot>
						</table>
						<p class={`diferencia ${r.diferenciaTarjeta === null ? "" : r.diferenciaTarjeta === 0 ? "cuadra" : "descuadra"}`}>
							{r.diferenciaTarjeta === null ? `Anota el cierre de los ${DATAFONOS} datáfonos para ver si cuadran. Si uno no se ha usado, pon 0.`
								: r.diferenciaTarjeta > 0 ? `Sobran ${euros(r.diferenciaTarjeta)}`
								: r.diferenciaTarjeta < 0 ? `Faltan ${euros(-r.diferenciaTarjeta)}`
								: r.contadoTarjeta === null ? "Sin cobros con tarjeta." : "Los datáfonos cuadran."}
						</p>
						{r.pagoCruzado && (
							<p class="aviso aviso-pago">
								{r.diferenciaTarjeta! > 0
									? `Falta en la caja lo mismo que sobra en los datáfonos: quizá se cobraron ${euros(r.diferenciaTarjeta!)} con tarjeta y se registraron como efectivo.`
									: `Sobra en la caja lo mismo que falta en los datáfonos: quizá se cobraron ${euros(-r.diferenciaTarjeta!)} en efectivo y se registraron como tarjeta.`}
							</p>
						)}
					</Apuntes>

					<Apuntes key={`g${fecha}`} tipo="gasto" jornada={jornada} fecha={fecha} operar={operar} />
				</div>
			</div>

			{!dosPaginas && <div class="resultado-papel" aria-hidden="true">{resultado}</div>}
			{dosPaginas && (
				<div class="segunda-pagina" aria-hidden="true">
					<CabeceraPapel titulo="Liquidación" detalle={detalle} />
					<div class="paneles">
						<div class="columna">
							{formas}
						</div>
						<div class="columna">
							<section class="panel">
								<h2>Gastos en efectivo</h2>
								{jornada.gastos.length ? (
									<table>
										<tbody>
											{jornada.gastos.map((g) => (
												<tr key={g.id}><td>{g.concepto}{!g.foto && <small class="sin-ticket">Sin ticket</small>}</td><td class="num">{euros(g.importe)}</td></tr>
											))}
										</tbody>
										<tfoot><tr><td>Total</td><td class="num">{euros(r.gastos)}</td></tr></tfoot>
									</table>
								) : (
									<p class="vacio-texto">Sin gastos anotados.</p>
								)}
							</section>
						</div>
					</div>
					<div class="resultado-papel">{resultado}</div>
				</div>
			)}

			{dialogo === "cerrar" && <CerrarJornada jornada={jornada} fecha={fecha} operar={operar} diferencia={r.diferencia} tarjeta={r.diferenciaTarjeta} alCerrar={() => setDialogo(null)} />}
			{dialogo === "reabrir" && <Acceso rol="responsable" titulo="Reabrir jornada" enviar={reabrir} alEntrar={() => setDialogo(null)} alCerrar={() => setDialogo(null)} />}

			<div class="acciones no-imprimir">
				{!jornada.cierre && <button type="button" class="boton-principal" onClick={() => setDialogo("cerrar")}>Cerrar jornada</button>}
				<button type="button" class="boton-secundario" onClick={() => print()}>Imprimir o guardar en PDF</button>
				<button type="button" class="boton-secundario" onClick={descargar}>Descargar para Excel</button>
			</div>
		</>
	);
}

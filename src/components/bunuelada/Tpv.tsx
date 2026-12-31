import { useState } from "preact/hooks";
import { euros, horaDe, jornadaDe } from "@/lib/bunuelada/nucleo";
import { Acceso } from "./Acceso";
import { CabeceraPapel } from "./CabeceraPapel";
import { CerrarPuesto, PuestoCerrado } from "./CierrePuesto";
import { Historial } from "./Historial";
import { Liquidacion } from "./Liquidacion";
import { VentaVista } from "./Venta";
import { api, haEntrado, leerPuesto, sincronizar, useVentas } from "./cliente";
import { useJornada } from "./jornada";

type Vista = "venta" | "liquidacion" | "historial";
const VISTAS: [Vista, string][] = [["venta", "Venta"], ["liquidacion", "Liquidación"], ["historial", "Historial"]];

const fechaLarga = (f: string) =>
	new Intl.DateTimeFormat("es-ES", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(new Date(`${f}T12:00:00Z`));

/** Cambia entre claro y oscuro. Comparte la preferencia con el resto de la web. */
function Modo() {
	const [oscuro, setOscuro] = useState(() => document.documentElement.classList.contains("dark"));
	const cambiar = () => {
		document.documentElement.classList.toggle("dark", !oscuro);
		localStorage.setItem("theme", oscuro ? "light" : "dark");
		setOscuro(!oscuro);
	};
	return (
		<button type="button" class="modo" onClick={cambiar} aria-label={oscuro ? "Usar modo claro" : "Usar modo oscuro"}>
			<svg viewBox="0 0 24 24" aria-hidden="true">
				{oscuro ? <path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /> : <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />}
			</svg>
		</button>
	);
}

export default function Tpv() {
	const { ventas, conexion, cierre, pendientes } = useVentas();
	const puesto = leerPuesto() || "Puesto";
	const [entrado, setEntrado] = useState(haEntrado);
	const [vista, setVista] = useState<Vista>("venta");
	const [responsable, setResponsable] = useState(false);
	const [pidiendo, setPidiendo] = useState<"puesto" | "responsable" | null>(null);
	const [cerrando, setCerrando] = useState(false);
	const hoy = jornadaDe(Date.now());
	const [elegida, setElegida] = useState<string | null>(null);
	const fecha = responsable && elegida ? elegida : hoy;

	const { jornada, leido, error, operar, reabrir } = useJornada(fecha, responsable && vista !== "venta", () => setResponsable(false));

	const propias = ventas.filter((v) => jornadaDe(v.creada) === hoy);
	const validas = propias.filter((v) => !v.anulada);

	const ir = (v: Vista) => {
		setVista(v);
		scrollTo(0, 0);
		if (v === "liquidacion" && !responsable) setPidiendo("responsable");
	};
	const salir = async () => {
		setResponsable(false);
		setElegida(null);
		setVista("venta");
		await api("acceso", "DELETE").catch(() => {});
	};

	const estado =
		conexion === "al-dia" && !pendientes ? "Conectado"
		: conexion === "conectando" ? "Conectando…"
		: conexion === "acceso" ? "Sesión caducada"
		: `${conexion === "sin-conexion" ? "Sin conexión" : conexion === "error" ? "Error del servidor" : "Enviando"}${pendientes ? ` · ${pendientes} sin enviar` : ""}`;

	// La luz dice si el puesto está abierto y con conexión; el texto solo sale cuando hay algo que atender.
	const atender = conexion === "acceso" ? "Volver a entrar" : pendientes ? `${pendientes} sin enviar` : conexion === "error" ? "Error" : cierre ? "Cerrado" : "";
	const luz = conexion === "al-dia" && pendientes ? "enviando" : conexion === "al-dia" && cierre ? "cerrado" : conexion;

	// Hasta que el dispositivo entra, el TPV no llega a dibujarse.
	if (!entrado) return <Acceso rol="puesto" inicio alEntrar={() => setEntrado(true)} />;

	const detalle = `${fechaLarga(fecha)}${responsable && leido ? ` · Datos de las ${horaDe(leido)}` : ""}`;

	return (
		<>
			<header class="cabecera">
				<div class="marca">
					<img src="/img/bunuelada/escudo-oscuro.webp" alt="" width="42" height="42" />
					<p><span>SEPULCRO</span> <span>DOLORES</span></p>
				</div>
				<nav aria-label="Secciones">
					{VISTAS.map(([v, nombre]) => (
						<button type="button" key={v} aria-current={vista === v ? "page" : undefined} onClick={() => ir(v)}>{nombre}</button>
					))}
				</nav>
				<button type="button" class={`estado estado-${luz}`} onClick={() => (conexion === "acceso" ? setPidiendo("puesto") : void sincronizar())} title={estado} aria-label={`${puesto}${cierre ? " cerrado" : ""}. ${estado}. ${conexion === "acceso" ? "Volver a entrar" : "Sincronizar"}`}>
					<b><i class="luz" />{puesto}</b>
					{atender && <span>{atender}</span>}
				</button>
				{!cierre && (
					<button type="button" class="modo" onClick={() => setCerrando(true)} aria-label="Cerrar puesto" title="Cerrar puesto">
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4H5v16h5M9.5 12H20M16 8l4 4-4 4" /></svg>
					</button>
				)}
				<Modo />
			</header>

			{vista === "venta" ? (
				<main class="zona-venta"><VentaVista cerrada={cierre && <PuestoCerrado puesto={puesto} cierre={cierre} ventas={propias} />} /></main>
			) : (
				<main>
					<CabeceraPapel titulo={vista === "liquidacion" ? "Liquidación" : "Historial"} detalle={detalle} />
					<div class="titulo">
						<div>
							<h1>{vista === "liquidacion" ? "Liquidación" : "Historial"}</h1>
							<p>{detalle}</p>
						</div>
						{responsable ? (
							<div class="titulo-controles no-imprimir">
								<label>
									<span class="oculto">Jornada</span>
									<select value={fecha} onChange={(e) => setElegida(e.currentTarget.value)}>
										{[...new Set([hoy, ...(jornada?.fechas ?? []), fecha])].sort().reverse().map((f) => (
											<option key={f} value={f}>{f === hoy ? "Hoy" : f.split("-").reverse().join("/")}</option>
										))}
									</select>
								</label>
								<button type="button" class="boton-secundario" onClick={salir}>Salir</button>
							</div>
						) : (
							<div class="titulo-controles no-imprimir">
								<button type="button" class="boton-secundario" onClick={() => setPidiendo("responsable")}>Entrar como responsable</button>
							</div>
						)}
					</div>

					<div class="zona">
					{responsable && error && <p class="aviso" role="alert">{error}{jornada ? " Ves los últimos datos recibidos." : ""}</p>}
					{responsable && !jornada && !error && <p class="vacio-texto">Cargando la jornada…</p>}

					{vista === "liquidacion" && (responsable
						? jornada && <Liquidacion jornada={jornada} fecha={fecha} operar={operar} reabrir={reabrir} detalle={detalle} />
						: <p class="vacio-texto">La liquidación solo la ve el responsable.</p>)}

					{vista === "historial" && (responsable
						? jornada && <Historial ventas={jornada.ventas} conPuesto operar={jornada.cierre ? undefined : operar} />
						: (
							<>
								<p class="resumen-puesto">Este dispositivo: {validas.length} {validas.length === 1 ? "venta" : "ventas"}, {euros(validas.reduce((s, v) => s + v.total, 0))}. Para anular una, entra como responsable.</p>
								<Historial ventas={propias} conPuesto={false} />
							</>
						))}
					</div>
				</main>
			)}

			{cerrando && <CerrarPuesto puesto={puesto} ventas={propias} alCerrar={() => { setCerrando(false); setVista("venta"); }} />}

			{pidiendo && (
				<Acceso
					key={pidiendo}
					rol={pidiendo}
					alEntrar={() => {
						if (pidiendo === "responsable") setResponsable(true);
						setPidiendo(null);
					}}
					alCerrar={() => setPidiendo(null)}
				/>
			)}
		</>
	);
}

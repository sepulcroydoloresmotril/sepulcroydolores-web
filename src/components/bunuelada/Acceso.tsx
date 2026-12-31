import { useState } from "preact/hooks";
import { Dialogo } from "./Dialogo";
import { api, marcarEntrado, mensajeDe, sincronizar } from "./cliente";

interface Props {
	rol: "puesto" | "responsable";
	/** Primera entrada: la foto de la procesión cubre la pantalla. */
	inicio?: boolean;
	titulo?: string;
	/** Sustituye a la entrada normal cuando el código confirma otra operación. */
	enviar?: (codigo: string) => Promise<unknown>;
	alEntrar: () => void;
	alCerrar?: () => void;
}

export function Acceso({ rol, inicio, titulo, enviar: operacion, alEntrar, alCerrar }: Props) {
	const [codigo, setCodigo] = useState("");
	const [error, setError] = useState("");
	const [enviando, setEnviando] = useState(false);

	const enviar = async (e: Event) => {
		e.preventDefault();
		setEnviando(true);
		setError("");
		try {
			if (operacion) await operacion(codigo);
			else await api("acceso", "POST", { rol, codigo });
			if (rol === "puesto" && !operacion) {
				marcarEntrado();
				// Pide al navegador que no borre las ventas guardadas si falta espacio.
				void navigator.storage?.persist?.();
				await sincronizar(); // trae el número de puesto
			}
			alEntrar();
		} catch (fallo) {
			setError(mensajeDe(fallo));
			setEnviando(false);
		}
	};

	return (
		<Dialogo titulo={titulo ? titulo : inicio ? "Buñuelada" : rol === "puesto" ? "Volver a entrar" : "Responsable"} clase={`dialogo-corto ${inicio ? "dialogo-inicio" : ""}`} alCerrar={alCerrar}>
			<form class="formulario" onSubmit={enviar}>
				<label>
					{rol === "puesto" ? "Código de acceso" : "PIN"}
					<input
						type="password"
						value={codigo}
						onInput={(e) => setCodigo(e.currentTarget.value)}
						inputMode={rol === "responsable" ? "numeric" : undefined}
						autocomplete="current-password"
						maxLength={100}
						required
						autofocus
					/>
				</label>
				{inicio && <p class="nota">Este dispositivo recibirá su número de puesto al entrar.</p>}
				<p class="error" role="alert">{error}</p>
				<button class="boton-principal" disabled={enviando}>{enviando ? "Un momento…" : (titulo ?? "Entrar")}</button>
			</form>
		</Dialogo>
	);
}

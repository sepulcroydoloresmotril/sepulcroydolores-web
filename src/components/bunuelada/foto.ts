/** Largo máximo del texto que se envía. D1 admite 2 MB por fila. */
const MAXIMO = 900_000;

/** Reduce la foto en el propio dispositivo y la devuelve como JPEG en base64. */
export async function reducirFoto(archivo: File): Promise<string> {
	const url = URL.createObjectURL(archivo);
	try {
		const imagen = new Image();
		imagen.src = url;
		await imagen.decode();
		for (const [lado, calidad] of [[1600, 0.72], [1300, 0.6], [1000, 0.5]]) {
			const escala = Math.min(1, lado / Math.max(imagen.naturalWidth, imagen.naturalHeight));
			const lienzo = document.createElement("canvas");
			lienzo.width = Math.max(1, Math.round(imagen.naturalWidth * escala));
			lienzo.height = Math.max(1, Math.round(imagen.naturalHeight * escala));
			const pincel = lienzo.getContext("2d")!;
			pincel.fillStyle = "#fff"; // un PNG transparente saldría negro
			pincel.fillRect(0, 0, lienzo.width, lienzo.height);
			pincel.drawImage(imagen, 0, 0, lienzo.width, lienzo.height);
			const texto = lienzo.toDataURL("image/jpeg", calidad).split(",")[1] ?? "";
			if (texto && texto.length <= MAXIMO) return texto;
		}
		throw new Error("La foto ocupa demasiado");
	} finally {
		URL.revokeObjectURL(url);
	}
}

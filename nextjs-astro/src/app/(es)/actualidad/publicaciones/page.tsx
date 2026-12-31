import Publicaciones, { publicacionesMetadata } from "@/views/actualidad/publicaciones";

export function generateMetadata() {
	return publicacionesMetadata("es");
}

export default function Page() {
	return <Publicaciones locale="es" />;
}

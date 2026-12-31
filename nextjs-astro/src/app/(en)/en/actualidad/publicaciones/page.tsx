import Publicaciones, { publicacionesMetadata } from "@/views/actualidad/publicaciones";

export function generateMetadata() {
	return publicacionesMetadata("en");
}

export default function Page() {
	return <Publicaciones locale="en" />;
}

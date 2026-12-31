"use client";

import { useEffect } from "react";

/**
 * Los álbumes estaban antes en la página de la galería con un ancla (#id): se lleva al álbum.
 * (Equivale al script inline de src/pages/actualidad/galeria/index.astro.)
 */
export default function GaleriaHashRedirect({ ids }: { ids: string[] }) {
	useEffect(() => {
		const id = decodeURIComponent(location.hash.slice(1));
		if (ids.includes(id)) location.replace(`${location.pathname.replace(/\/$/, "")}/${id}`);
	}, [ids]);
	return null;
}

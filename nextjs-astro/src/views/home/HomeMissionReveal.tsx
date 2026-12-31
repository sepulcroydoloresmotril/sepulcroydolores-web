"use client";

import { useEffect } from "react";
import s from "./home.module.css";

/** Revela el mosaico de "Nuestra misión" cuando entra en pantalla (script de src/pages/index.astro). */
export default function HomeMissionReveal() {
	useEffect(() => {
		const grid = document.querySelector<HTMLElement>("[data-mission-grid]");
		if (!grid || !("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const rect = grid.getBoundingClientRect();
		if (rect.top <= window.innerHeight) return;
		grid.setAttribute("data-animate", "");
		const io = new IntersectionObserver((entries) => {
			if (entries.some((entry) => entry.isIntersecting)) {
				grid.classList.add("is-in", s.isIn);
				io.disconnect();
			}
		}, { rootMargin: "0px 0px -15% 0px" });
		io.observe(grid);
		return () => {
			io.disconnect();
			grid.removeAttribute("data-animate");
			grid.classList.remove("is-in", s.isIn);
		};
	}, []);
	return null;
}

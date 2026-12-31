/** @type {import('tailwindcss').Config} */
const defaultTheme = require('tailwindcss/defaultTheme')

export default {
	// Los hover:/group-hover: solo se aplican con ratón; en táctil no se quedan "pegados" al tocar.
	future: {
		hoverOnlyWhenSupported: true,
	},
	content: [
		'./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}',
	],
	darkMode: 'class',
	theme: {
		extend: {
			// Ancho de las secciones: 1140px de contenido útil. `site` sin relleno; `site-x` con el relleno lateral de lg (2 × 3rem) incluido.
			maxWidth: {
				site: '71.25rem',
				'site-x': '77.25rem',
			},
			fontFamily: {
				// otra fuente
				// https://all-free-download.com/font/download/roman_font_7_6914693.html 
			 	roman: ['"Roman SD"', ...defaultTheme.fontFamily.serif],
				lato: ['Lato', ...defaultTheme.fontFamily.sans],
				garamond: ['"EB Garamond Variable"', '"EB Garamond"', ...defaultTheme.fontFamily.serif],
			},
			colors: {
				brand: {
					// Cada theme puede cambiar estos colores; sin variable definida, son los de siempre.
					black: 'rgb(var(--brand-black, 25 25 25) / <alpha-value>)',
					red: 'rgb(var(--brand-red, 153 27 30) / <alpha-value>)',
					// Dorado de marca: acento secundario y escaso (LXXV, filetes). Se aclara en oscuro (ver Layout.astro).
					gold: 'rgb(var(--brand-gold) / <alpha-value>)',
					// Rojo para texto, enlaces e indicadores: #991B1E en claro, aclarado en oscuro para contraste AA.
					accent: 'rgb(var(--brand-accent) / <alpha-value>)',
					pearl: 'rgb(var(--brand-pearl, 244 242 239) / <alpha-value>)',
					white: 'rgb(var(--brand-pearl, 244 242 239) / <alpha-value>)',
				},
			},
			// Superficies y filetes por tema: sólidos, para que en oscuro se distingan del fondo.
			backgroundColor: {
				surface: 'rgb(var(--surface) / <alpha-value>)',
				'surface-2': 'rgb(var(--surface-2) / <alpha-value>)',
			},
			borderColor: {
				line: 'rgb(var(--line) / <alpha-value>)',
				'line-strong': 'rgb(var(--line-strong) / <alpha-value>)',
			},
			divideColor: {
				line: 'rgb(var(--line) / <alpha-value>)',
			},
			textColor: {
				muted: 'rgb(var(--muted) / <alpha-value>)',
			},
			transitionTimingFunction: {
				'out-expo': 'var(--ease-out-expo)',
			},
			letterSpacing: {
				'cofrade': '0.3em',    // Espaciado para subtítulos y branding
			},
		},
	},
	plugins: [],
}

/**
 * Datos institucionales de la corporación.
 *
 * Fuente única para la ficha legal publicada en la home y para el JSON-LD.
 * Se mantienen aquí (y no en variables de entorno) porque son datos legales
 * estables que deben renderizarse siempre en el HTML servido: Google for
 * Nonprofits verifica manualmente la relación entre el dominio y la entidad.
 *
 * IMPORTANTE: `legalName` debe coincidir carácter a carácter con el nombre
 * registrado en Goodstack.
 */

export const organization = {
	legalName: 'Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores',
	shortName: 'Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores',
	nature:
		'Entidad religiosa sin ánimo de lucro. Hermandad sacramental erigida canónicamente en la Archidiócesis de Granada y cofradía oficial de la ciudad de Motril.',
	cif: 'G18252254',
	verification: 'Entidad verificada por Goodstack — ID registrado 027197',
	address: {
		street: 'Calle Comedias, 14',
		postalCode: '18600',
		city: 'Motril',
		province: 'Granada',
		country: 'España',
	},
	canonicalSeat:
		'Iglesia Mayor Parroquial de Nuestra Señora de la Encarnación (Motril)',
	email: 'admin@sepulcroydoloresmotril.es',
	siteUrl: 'https://sepulcroydoloresmotril.es',
	foundedYear: '1931',
} as const

export const addressOneLine = `${organization.address.street}, ${organization.address.postalCode} ${organization.address.city} (${organization.address.province}), ${organization.address.country}`

export const mission = [
	{
		title: 'Culto y liturgia',
		text: 'Promovemos el culto público al Santísimo Sacramento y la devoción a Nuestro Padre Jesús en su Santo Sepulcro y a Nuestra Señora de los Dolores, con cultos propios a lo largo de todo el año litúrgico.',
	},
	{
		title: 'Semana Santa de Motril',
		text: 'Organizamos la Procesión del Santo Entierro del Viernes Santo, desfile oficial de luto de la ciudad, al que el Ayuntamiento de Motril es Hermano Mayor Honorario.',
	},
	{
		title: 'Formación y juventud',
		text: 'Sostenemos la formación cristiana de los hermanos y el relevo generacional a través de nuestro grupo infantil y juvenil bajo la advocación de María Santísima de la Caridad.',
	},
	{
		title: 'Caridad y patrimonio',
		text: 'Ejercemos la acción caritativa propia de la hermandad y conservamos, restauramos e investigamos un patrimonio artístico y documental de cinco siglos.',
	},
]

export const titulares = [
	{
		name: 'Santísimo Cristo Yacente',
		author: 'Domingo Sánchez Mesa',
		year: '1947',
		school: 'Escuela granadina',
		image: '/img/cristo_yacente_cara.jpg',
		alt: 'Rostro del Santísimo Cristo Yacente, obra de Domingo Sánchez Mesa',
		text: 'Heredero directo de la estética barroca granadina, Sánchez Mesa talló un cuerpo de rigor anatómico extremo y una policromía que enfatiza la palidez de la muerte sin caer en el patetismo: la nobleza serena de la tradición de los Mora. Procesiona en urna cada Viernes Santo.',
	},
	{
		name: 'Nuestra Señora de los Dolores',
		author: 'Antonio Illanes Rodríguez',
		year: '1951',
		school: 'Escuela sevillana',
		image: null,
		alt: '',
		text: 'La Dolorosa de Illanes trajo a la hermandad la belleza idealizada y el dolor contenido de la escuela sevillana: mirada baja, manos entrelazadas. Su ajuar de mantos y su paso de palio son fruto de décadas de trabajo de camareras y artesanos motrileños.',
	},
]

export const milestones = [
	{
		year: '1616',
		text: 'El Ayuntamiento de Motril fija el Viernes Santo para el Santo Entierro.',
	},
	{
		year: '1712',
		text: 'El Cardenal Belluga inaugura la Capilla de la Virgen de los Dolores.',
	},
	{
		year: '1938',
		text: 'La explosión de la Iglesia Mayor destruye la capilla y el patrimonio.',
	},
	{
		year: '1947',
		text: 'Sánchez Mesa talla el Santísimo Cristo Yacente.',
	},
	{
		year: '1951',
		text: 'Illanes entrega la imagen de Nuestra Señora de los Dolores.',
	},
	{
		year: '2006',
		text: 'Juan Carlos I acepta ser Hermano Mayor Honorario.',
	},
]

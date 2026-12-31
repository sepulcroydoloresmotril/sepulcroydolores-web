import type { NewsItem } from "./types";

/** Noticias generales (siempre visibles). Fuentes: El Faro de Motril, Gente de Paz y Granada Cofrade. */
export const generalNews: NewsItem[] = [
	{
		slug: "procesion-espigas-2026",
		date: "2026-06-14",
		category: "cultos",
		title: { es: "La cofradía, en la procesión de las Espigas de 2026", en: "The brotherhood in the procession of the Ears of Wheat 2026" },
		image: "espigas2026Bacala",
		album: "espigas-2026",
		summary: {
			es: "El domingo 14 de junio, la \"bacalá\" de la cofradía abrió de madrugada, junto a la bandera de la Adoración Nocturna, la procesión de las Espigas.",
			en: "On Sunday 14 June the brotherhood's \"bacalá\" led at dawn, together with the banner of the Nocturnal Adoration, the procession of the Ears of Wheat.",
		},
		body: {
			es: [
				"El domingo 14 de junio, una semana después del Corpus Christi, la \"bacalá\" de la cofradía abrió de madrugada, junto a la bandera de la Adoración Nocturna, la tradicional procesión de las Espigas, que bendice los campos de Motril desde lo alto de la ciudad.",
			],
			en: [
				"On Sunday 14 June, a week after Corpus Christi, the brotherhood's \"bacalá\" led at dawn, together with the banner of the Nocturnal Adoration, the traditional procession of the Ears of Wheat, which blesses the fields of Motril from the top of the town.",
			],
		},
	},
	{
		slug: "corpus-christi-2026",
		date: "2026-06-07",
		category: "cultos",
		title: { es: "La cofradía, en el Corpus Christi de 2026", en: "The brotherhood at Corpus Christi 2026" },
		image: "altarCorpus2026",
		album: "corpus-2026",
		summary: {
			es: "Como Hermandad Sacramental de la Iglesia Mayor, la cofradía levantó uno de los altares del recorrido y, como cada año, acompañó al Santísimo en la procesión del Corpus Christi.",
			en: "As the Sacramental Brotherhood of the Iglesia Mayor, the brotherhood set up one of the altars on the route and, as every year, accompanied the Blessed Sacrament in the Corpus Christi procession.",
		},
		body: {
			es: [
				"El domingo 7 de junio Motril celebró el Corpus Christi con una única misa en la Iglesia Mayor de la Encarnación, a la que acudieron todas las hermandades y cofradías de la ciudad. Este año la celebración y la procesión se trasladaron a la tarde, para evitar el calor del mediodía, y por las obras del templo la custodia salió por su puerta posterior.",
				"La cofradía, Hermandad Sacramental de la Iglesia Mayor, levantó uno de los altares del recorrido, presidido por un Niño Jesús y una imagen de la Virgen, con un cuadro del triunfo de la Eucaristía.",
				"Como cada año, la cofradía acompañó al Santísimo en el cortejo procesional.",
			],
			en: [
				"On Sunday 7 June Motril celebrated Corpus Christi with a single Mass in the Iglesia Mayor de la Encarnación, attended by all the city's brotherhoods. This year the celebration and procession were moved to the evening to avoid the midday heat, and because of building work the monstrance left through the back door of the church.",
				"The brotherhood, Sacramental Brotherhood of the Iglesia Mayor, set up one of the altars on the route, presided over by a Child Jesus and an image of the Virgin, with a painting of the triumph of the Eucharist.",
				"As every year, the brotherhood accompanied the Blessed Sacrament in the procession.",
			],
		},
	},
	{
		slug: "viernes-santo-2026",
		date: "2026-04-03",
		category: "cultos",
		title: { es: "Un Viernes Santo para solemnizar el entierro de Cristo", en: "A Good Friday to solemnise the burial of Christ" },
		summary: {
			es: "El Santo Entierro salió a las nueve de la noche ante una plaza de España llena y estrenó recorrido por Catalanes, San Rafael y la plaza de la Trinidad.",
			en: "The Santo Entierro left at nine in the evening before a packed Plaza de España and followed a new route through Catalanes, San Rafael and the Plaza de la Trinidad.",
		},
		image: "urnaNoche",
		album: "viernes-santo",
		body: {
			es: [
				"A las nueve de la noche del Viernes Santo, 3 de abril, el cortejo salió por la puerta lateral del crucero de la Iglesia Mayor, con una plaza de España abarrotada y un tiempo primaveral. Abrían la procesión tres tambores roncos, la cruz de guía y un numeroso Grupo Joven, cuya presencia sorprendió este año.",
				"La capilla musical GranaMusic acompañó al Santo Sepulcro con composiciones de duelo, y la Asociación Musical de Pitres participó por primera vez tras el palio de Nuestra Señora de los Dolores. En la salida, el capataz del Cristo cedió la primera \"levantá\" a su antecesor y antiguo hermano mayor, José Joaquín Jerónimo Miranda.",
				"Los dos pasos, portados a varal malagueño, recorrieron Puerta Granada y la carrera oficial y estrenaron un itinerario por Catalanes, San Rafael y la plaza de la Trinidad antes de recogerse en la Iglesia Mayor.",
				"Formaron el cortejo unos 160 nazarenos. Unos setenta hermanos portaron el paso de la urna y unos sesenta el palio de la Virgen, cuyo trono se exornó con rosas blancas, fresias e hipérico. La cofradía estrenó este año un tul de encaje de Bruselas del siglo XIX y un juego de doce báculos.",
			],
			en: [
				"At nine in the evening on Good Friday, 3 April, the procession left through the side door of the transept of the Iglesia Mayor, before a packed Plaza de España and in spring weather. It was led by three muffled drums, the guiding cross and a large Youth Group, whose numbers were a surprise this year.",
				"The GranaMusic ensemble accompanied the Santo Sepulcro with funeral pieces, and the Asociación Musical de Pitres took part for the first time behind the canopy of Nuestra Señora de los Dolores. As the procession left, the foreman of the Christ gave the first \"levantá\" to his predecessor and former hermano mayor, José Joaquín Jerónimo Miranda.",
				"The two floats, carried on long poles in the Málaga style, passed through Puerta Granada and the official route and followed a new itinerary through Catalanes, San Rafael and the Plaza de la Trinidad before returning to the Iglesia Mayor.",
				"Some 160 robed brothers took part. About seventy brothers carried the urn float and about sixty the Virgin's canopy, whose float was decorated with white roses, freesias and hypericum. This year the brotherhood presented a nineteenth-century Brussels lace tulle and a set of twelve staffs.",
			],
		},
	},
	{
		slug: "stabat-mater-2026",
		date: "2026-03-27",
		category: "cultos",
		title: { es: "El Stabat Mater de Pergolesi, en el Viernes de Dolores", en: "Pergolesi's Stabat Mater on the Friday of Sorrows" },
		summary: {
			es: "Odysée Spain interpretó el Stabat Mater de Pergolesi mientras la Virgen recorría la nave central de la Iglesia Mayor.",
			en: "Odysée Spain performed Pergolesi's Stabat Mater as the Virgin was carried along the nave of the Iglesia Mayor.",
		},
		image: "stabat2026Nave",
		album: "stabat-mater-2026",
		body: {
			es: [
				"El Viernes de Dolores, 27 de marzo, la cofradía celebró el canto del Stabat Mater en honor de su titular mariana, recuperado en 2004 a partir de las fundaciones del cardenal Belluga. Tras la misa de las ocho de la tarde, oficiada por el consiliario José Ignacio Martínez, comenzó a las nueve el concierto.",
				"Odysée Spain, dirigida por Alejandro Galindo, con la mezzosoprano Susana Guerrero y la soprano María Jesús García, interpretó el Stabat Mater de Giovanni Battista Pergolesi mientras Nuestra Señora de los Dolores recorría la nave central hasta el altar mayor.",
			],
			en: [
				"On the Friday of Sorrows, 27 March, the brotherhood celebrated the singing of the Stabat Mater in honour of its Marian titular image, revived in 2004 from Cardinal Belluga's foundations. After the 8 p.m. Mass, celebrated by the spiritual director José Ignacio Martínez, the concert began at nine.",
				"Odysée Spain, conducted by Alejandro Galindo, with the mezzo-soprano Susana Guerrero and the soprano María Jesús García, performed Giovanni Battista Pergolesi's Stabat Mater as Nuestra Señora de los Dolores was carried along the nave to the high altar.",
			],
		},
	},
	{
		slug: "procesion-caridad-2026",
		date: "2026-03-21",
		category: "juventud",
		title: { es: "El Grupo Joven procesiona a María Santísima de la Caridad", en: "The Youth Group carries María Santísima de la Caridad in procession" },
		image: "caridadProcesion2026",
		album: "caridad-2026",
		summary: {
			es: "Por tercer año, el Grupo Joven sacó en procesión a su titular en los días previos a la Semana Santa.",
			en: "For the third year, the Youth Group carried its titular image in procession in the days before Holy Week.",
		},
		body: {
			es: [
				"El sábado 21 de marzo María Santísima de la Caridad, obra de Israel Cornejo Sánchez y titular del Grupo Joven, salió en procesión desde la Iglesia Mayor de la Encarnación. Era su tercera salida desde que la imagen llegó a la cofradía en marzo de 2024.",
				"La Virgen, portada al hombro por los jóvenes hermanos, lució un manto bordado en oro, fajín rojo y los rosarios ofrecidos por sus devotos.",
			],
			en: [
				"On Saturday 21 March María Santísima de la Caridad, by Israel Cornejo Sánchez and titular image of the Youth Group, left the Iglesia Mayor de la Encarnación in procession. It was her third procession since the image came to the brotherhood in March 2024.",
				"The Virgin, carried on the shoulders of the young brothers, wore a mantle embroidered in gold, a red sash and the rosaries offered by her devotees.",
			],
		},
	},
	{
		slug: "triduo-cuaresmal-2026",
		date: "2026-03-13",
		category: "cultos",
		title: { es: "Triduo cuaresmal y vía crucis del Cristo", en: "Lenten triduum and Way of the Cross of Christ" },
		summary: {
			es: "Del 13 al 15 de marzo la cofradía celebró su triduo, con el vía crucis del Cristo, la presentación del cartel, la Hora Santa joven y el besapiés.",
			en: "From 13 to 15 March the brotherhood held its triduum, with the Way of the Cross of Christ, the presentation of the poster, the youth Holy Hour and the besapiés.",
		},
		image: "viaCrucis2026Salida",
		album: "cuaresma-2026",
		body: {
			es: [
				"Como establecen sus Estatutos, la cofradía celebró los días 13, 14 y 15 de marzo su triduo cuaresmal en la Iglesia Mayor de la Encarnación, con misa a las ocho de la tarde oficiada por el consiliario y párroco José Ignacio Martínez, para gloria de sus titulares y en memoria de los hermanos difuntos.",
				"El viernes 13, tras la misa, el Cristo del Santo Sepulcro recorrió las calles cercanas en vía crucis penitencial. El sábado se presentó el cartel de la estación de penitencia de 2026, el primer año en que todas las cofradías de Motril editaron el suyo. El domingo el Grupo Joven celebró la Hora Santa joven ante el Santísimo, se impuso la medalla a los nuevos hermanos y el Cristo se expuso en solemne y devoto besapiés.",
			],
			en: [
				"As its Statutes lay down, the brotherhood held its Lenten triduum on 13, 14 and 15 March in the Iglesia Mayor de la Encarnación, with Mass at 8 p.m. celebrated by the spiritual director and parish priest José Ignacio Martínez, for the glory of its titular images and in memory of the deceased brothers.",
				"On Friday 13, after Mass, the Christ of the Holy Sepulchre was carried through the nearby streets in a penitential Way of the Cross. On Saturday the poster for the 2026 procession was presented, the first year in which all the brotherhoods of Motril published their own. On Sunday the Youth Group held the youth Holy Hour before the Blessed Sacrament, the medal was placed on the new members and the Christ was displayed for the solemn and devout besapiés.",
			],
		},
	},
	{
		slug: "viernes-santo-2025",
		date: "2025-04-18",
		category: "cultos",
		title: { es: "Uno de los cortejos más extensos que se recuerdan", en: "One of the longest processions in memory" },
		summary: {
			es: "El Santo Entierro de 2025 reunió un amplio cortejo de penitentes, mantillas, Grupo Joven y portadores, con la Banda de Música Alquife-Hueneja-Lanteira tras la Virgen.",
			en: "The 2025 Santo Entierro brought together a large procession of penitents, ladies in mantilla, Youth Group and bearers, with the Alquife-Hueneja-Lanteira band behind the Virgin.",
		},
		image: "palioNoche",
		album: "viernes-santo",
		body: {
			es: [
				"El Viernes Santo, 18 de abril, la cofradía salió a las nueve de la noche de la Iglesia Mayor. Según su hermano mayor, David Correa Galeote, fue uno de los cortejos más extensos que se recuerdan, tanto en penitentes como en mantillas, Grupo Joven y hermanos portadores.",
				"Nuestra Señora de los Dolores estrenó un encaje de Valenciennes donado por un hermano y lució el escudo del cardenal Belluga, el medallón de los siete puñales y el fajín del general Juan Carlos Medina. Tras el palio, la Banda de Música Alquife-Hueneja-Lanteira interpretó marchas como \"Mi Amargura\", \"Concha\" y \"La Madrugá\", y en la plaza de España, con los dos pasos frente a frente, \"La muerte no es el final\".",
			],
			en: [
				"On Good Friday, 18 April, the brotherhood left the Iglesia Mayor at nine in the evening. According to its hermano mayor, David Correa Galeote, it was one of the longest processions in memory, in penitents, ladies in mantilla, Youth Group and bearers alike.",
				"Nuestra Señora de los Dolores wore for the first time a Valenciennes lace given by a brother, together with Cardinal Belluga's coat of arms, the medallion of the seven daggers and General Juan Carlos Medina's sash. Behind the canopy, the Alquife-Hueneja-Lanteira band played marches such as \"Mi Amargura\", \"Concha\" and \"La Madrugá\", and in the Plaza de España, with the two floats facing each other, \"La muerte no es el final\".",
			],
		},
	},
	{
		slug: "procesion-caridad-2025",
		date: "2025-04-05",
		category: "juventud",
		title: { es: "La Virgen de la Caridad, recibida en el Ayuntamiento", en: "The Virgen de la Caridad received at the City Hall" },
		summary: {
			es: "En su segunda salida, la titular del Grupo Joven fue recibida por la alcaldesa en la puerta de la casa consistorial.",
			en: "On her second procession, the Youth Group's titular image was received by the mayor at the door of the City Hall.",
		},
		body: {
			es: [
				"El sábado 5 de abril, a las seis y media de la tarde, salió de la Iglesia Mayor la procesión de María Santísima de la Caridad, obra de Israel Cornejo Sánchez, con el Grupo Joven de la cofradía. La acompañaron los grupos jóvenes de Pasión, Gran Poder, Humildad y Victoria, Angustias, Virgen del Carmen, Divina Pastora y Virgen de la Cabeza.",
				"Delante del cuerpo de acólitos marchaban los más pequeños tocando las carracas. La Virgen, vestida por Abraham Ortega con una saya cedida por Carlos Gustavo Fernández Páramo y un manto donado por varios hermanos, fue recibida por la alcaldesa en la puerta del Ayuntamiento, donde el capataz le ofreció una \"levantá\". Cerró el cortejo la Agrupación Musical Nuestra Señora del Carmen de Calahonda.",
			],
			en: [
				"On Saturday 5 April, at half past six in the evening, the procession of María Santísima de la Caridad, by Israel Cornejo Sánchez, left the Iglesia Mayor with the brotherhood's Youth Group. It was accompanied by the youth groups of Pasión, Gran Poder, Humildad y Victoria, Angustias, Virgen del Carmen, Divina Pastora and Virgen de la Cabeza.",
				"In front of the acolytes the youngest children played wooden clappers. The Virgin, dressed by Abraham Ortega with a skirt lent by Carlos Gustavo Fernández Páramo and a mantle given by several brothers, was received by the mayor at the door of the City Hall, where the foreman offered her a \"levantá\". The Agrupación Musical Nuestra Señora del Carmen of Calahonda closed the procession.",
			],
		},
	},
	{
		slug: "nueva-junta-2025",
		date: "2025-03-15",
		category: "cultos",
		title: { es: "La nueva Junta de Gobierno jura sus cargos", en: "The new Governing Board is sworn in" },
		summary: {
			es: "Durante el triduo cuaresmal de 2025 juró sus cargos la nueva Junta presidida por David Correa Galeote, que culmina la renovación iniciada en septiembre de 2024.",
			en: "During the 2025 Lenten triduum the new Board led by David Correa Galeote was sworn in, completing the renewal begun in September 2024.",
		},
		body: {
			es: [
				"El sábado 15 de marzo, en el triduo cuaresmal, los miembros de la nueva Junta de Gobierno juraron sus cargos. Culminaba así la renovación institucional iniciada en septiembre de 2024 con la elección por unanimidad de David Correa Galeote como Comisario Presidente. La nueva junta combina experiencia y tradición con juventud.",
				"El triduo había comenzado el viernes 14 con el vía crucis del Cristo y concluyó el domingo 16 con el solemne besapiés y la imposición de la medalla al nuevo capitán jefe del Servicio Marítimo de la Guardia Civil, cuerpo que es mayordomo honorario de Nuestra Señora de los Dolores.",
			],
			en: [
				"On Saturday 15 March, during the Lenten triduum, the members of the new Governing Board were sworn in. This completed the institutional renewal that began in September 2024 with the unanimous election of David Correa Galeote as Comisario Presidente. The new board combines experience and tradition with youth.",
				"The triduum had begun on Friday 14 with the Way of the Cross of Christ and ended on Sunday 16 with the solemn besapiés and the placing of the medal on the new head captain of the Civil Guard's Maritime Service, a corps that is honorary steward of Nuestra Señora de los Dolores.",
			],
		},
	},
];

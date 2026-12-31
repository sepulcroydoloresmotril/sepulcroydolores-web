const suffix = " | Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril";

const translations = {
	calendario: {
		title: "Calendario de cultos",
		meta: {
			title: `Calendario de cultos${suffix}`,
			description:
				"Año litúrgico de la Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril: culto mensual, Cuaresma, Stabat Mater, Santo Entierro, Corpus Christi, 15 de septiembre y difuntos.",
			keywords: "cultos, calendario, cofradía, Motril, Stabat Mater, Viernes de Dolores, Corpus Christi, tercer domingo",
		},
		eyebrow: "Año litúrgico",
		lead: "El año de la cofradía gira en torno a la Eucaristía, a la Pasión de Cristo y a los Dolores de su Madre. Este es el resumen de sus cultos a lo largo del año.",
		timelineTitle: "El año litúrgico de la cofradía",
		timelineNote: "Las fechas y horas concretas de cada año se publican en la Agenda.",
		timeline: [
			{
				date: "Tercer domingo de cada mes",
				title: "Misa de hermandad",
				text: "Culto mensual de la cofradía en la Iglesia Mayor de la Encarnación, precedido por la Hora Santa joven.",
			},
			{
				date: "Cuaresma",
				title: "Ejercicios de piedad y Función Principal",
				text: "Triduo cuaresmal, vía crucis del Cristo, Función Principal y besapiés.",
			},
			{
				date: "Viernes de Dolores",
				title: "Stabat Mater",
				text: "Concierto devocional ante Nuestra Señora de los Dolores, heredero de las fundaciones del cardenal Belluga.",
			},
			{
				date: "Viernes Santo",
				title: "Santo Entierro",
				text: "Estación de penitencia con el Santo Sepulcro y Nuestra Señora de los Dolores, en la procesión oficial de la ciudad.",
			},
			{
				date: "Corpus Christi",
				title: "Procesión de Su Divina Majestad",
				text: "Participación de la cofradía como Hermandad Sacramental de la Iglesia Mayor.",
			},
			{
				date: "15 de septiembre",
				title: "Festividad de los Dolores Gloriosos de la Virgen María",
				text: "Solemnes cultos y besamanos.",
			},
			{
				date: "Noviembre",
				title: "Misa de réquiem",
				text: "Oración por los hermanos difuntos. Además, misa por cada hermano que fallece.",
			},
			{
				date: "Tercer domingo de cada mes",
				title: "Hora Santa joven",
				text: "Adoración ante el Santísimo organizada por el Grupo Joven, justo antes del culto mensual.",
			},
		],
		cardsTitle: "Cada culto, con detalle",
		cards: {
			tercerDomingo: "Misa de hermandad, Hora Santa joven y oración por los hermanos difuntos.",
			cuaresma: "Triduo, vía crucis, Función Principal y besapiés al Cristo.",
			stabatMater: "Origen belluguiano, recuperación en 2004 y texto de la secuencia.",
			dolores15: "Misa solemne y besamanos a Nuestra Señora de los Dolores.",
			corpus: "La cofradía como Hermandad Sacramental de la Iglesia Mayor.",
		},
		agenda: {
			title: "Fechas de este año",
			text: "Los horarios cambian cada año. Consulte la Agenda para ver las fechas y horas de los próximos cultos.",
			link: "Ir a la Agenda",
		},
		lxxv: {
			title: "LXXV aniversario de la bendición de Nuestra Señora de los Dolores",
			text: "Entre abril de 2027 y abril de 2028 se añaden cultos extraordinarios con motivo del aniversario.",
			link: "Ver los cultos del aniversario",
		},
	},

	tercerDomingo: {
		title: "Cultos mensuales: el tercer domingo",
		meta: {
			title: `Cultos mensuales del tercer domingo${suffix}`,
			description: "Cultos mensuales de la Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores en la Iglesia Mayor de Motril: misa de hermandad del tercer domingo, Hora Santa joven y oración por los hermanos difuntos.",
			keywords: "tercer domingo, misa de hermandad, Hora Santa joven, difuntos, misa de réquiem, culto mensual, Motril, cofradía",
		},
		eyebrow: "Misa de hermandad",
		lead: "Cada tercer domingo de mes, la cofradía se reúne en torno a la Eucaristía en su sede canónica.",
		sections: [
			{
				id: "misa",
				title: "La misa de hermandad",
				paragraphs: [
					"Cada tercer domingo de mes la cofradía celebra sus cultos mensuales en honor de sus titulares en la Iglesia Mayor de Nuestra Señora de la Encarnación, su sede canónica. La misa de hermandad reúne a los hermanos ante el Santo Sepulcro y Nuestra Señora de los Dolores, y es el culto ordinario con el que la cofradía alimenta, a lo largo del año, la vida de fe que se manifiesta después en la estación de penitencia del Viernes Santo.",
					"La misa está abierta a todos los fieles, sean o no hermanos. En ella se ruega por las necesidades de la cofradía y de la parroquia.",
				],
			},
			{
				id: "hora-santa-joven",
				title: "La Hora Santa joven",
				paragraphs: [
					"Justo antes de los cultos mensuales, el Grupo Joven de la cofradía prepara y anima la Hora Santa joven. La Hora Santa es una de las formas más antiguas de oración ante el Santísimo Sacramento: una hora de adoración a Jesucristo presente en la Eucaristía. Nace del deseo de acompañar al Señor en la noche de Getsemaní, cuando pidió a sus discípulos que velaran con Él y les preguntó: \"¿No habéis podido velar una hora conmigo?\" (Mt 26,40).",
					"Durante la Hora Santa el Santísimo se expone en la custodia sobre el altar. Se alternan la lectura de la Palabra de Dios, la meditación, los cantos, las peticiones y, sobre todo, el silencio ante el Señor. Al final, el sacerdote imparte la bendición con el Santísimo y lo reserva de nuevo en el sagrario.",
					"Para los jóvenes es un momento de encuentro personal con Cristo y de oración en común, y una forma de vivir la dimensión eucarística de la cofradía como Hermandad Sacramental de la Iglesia Mayor.",
				],
			},
			{
				id: "difuntos",
				title: "Los hermanos difuntos",
				paragraphs: [
					"La cofradía reza por sus hermanos difuntos a lo largo de todo el año: en la misa de hermandad de cada tercer domingo se les encomienda, y las misas del triduo cuaresmal se ofrecen también por ellos.",
					"Cada noviembre, el mes en que la Iglesia recuerda con especial intensidad a los fieles difuntos desde la conmemoración del día 2, la cofradía celebra una misa de réquiem por todos ellos. Y cuando fallece un hermano, celebra una misa por su alma.",
					"Es una expresión de fraternidad y de fe en la resurrección: quien ha vivido unido a Cristo y a su Madre en la cofradía es encomendado a la misericordia de Dios. Una cofradía del Santo Entierro, que contempla a Cristo en el sepulcro, sabe que la muerte no es el final.",
				],
			},
		],
		lxxvCorona: {
			title: "La Corona Dolorosa en el año del aniversario",
			paragraphs: [
				"Durante el año del LXXV aniversario de la bendición de Nuestra Señora de los Dolores, la cofradía promueve el rezo de la Corona Dolorosa, en unión con la comunidad parroquial, en la hora previa a la misa del tercer domingo.",
				"La Corona Dolorosa es una oración mariana que recorre los siete dolores de la Virgen María a lo largo de la vida de Jesús: la profecía de Simeón, la huida a Egipto, la pérdida del Niño en el templo, el encuentro con Jesús camino del Calvario, la crucifixión y muerte, el descendimiento y la sepultura. Es la devoción propia de los Siervos de María, que en el siglo XVII fundaron en Motril una congregación dedicada a los Dolores de la Virgen.",
				"El 30 de mayo de 2027 se celebrará además un rezo público de la Corona Dolorosa por los alrededores de la parroquia, con la imagen de la Virgen en las andas del Stabat Mater.",
			],
		},
		pending: {
			title: "Hora y lugar",
		},
		agendaLink: "Consulte la Agenda para ver cada convocatoria.",
		groupLink: "Conozca al Grupo Joven",
	},


	cuaresma: {
		title: "Cuaresma y Función Principal",
		meta: {
			title: `Cuaresma y Función Principal${suffix}`,
			description:
				"Cultos cuaresmales de la Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril: ejercicios de piedad y Función Principal.",
			keywords: "Cuaresma, Función Principal, Cristo Yacente, ejercicios de piedad, Motril",
		},
		eyebrow: "Triduo y besapiés",
		lead: "La Cuaresma es el tiempo de preparación de los hermanos para la Semana Santa.",
		sections: [
			{
				"title": "El triduo cuaresmal",
				"paragraphs": [
					"Cada Cuaresma, como establecen sus Estatutos, la cofradía celebra un triduo en honor de sus titulares en la Iglesia Mayor de la Encarnación. Durante tres días, de viernes a domingo, se celebra la santa misa para gloria y veneración del Cristo en su Santo Sepulcro y de Nuestra Señora de los Dolores, y en memoria de todos los hermanos difuntos. La predicación corre a cargo del consiliario de la cofradía, el párroco de la Encarnación.",
					"La misa de cada día del triduo se celebra a las 20.00 h. En 2026 el triduo tuvo lugar del viernes 13 al domingo 15 de marzo y lo ofició el consiliario y párroco, José Ignacio Martínez.",
					"Los días del triduo son también de preparación para la Semana Santa. La parroquia organiza además en Cuaresma unos ejercicios espirituales dirigidos especialmente a las cofradías, a los que asiste un numeroso grupo de hermanos."
				]
			},
			{
				"title": "El vía crucis del Cristo",
				"paragraphs": [
					"El viernes del triduo, al terminar la misa de las 20.00 h, el Señor sale de la Iglesia Mayor en vía crucis penitencial, mientras los fieles rezan las catorce estaciones del camino de Jesús hacia el Calvario. Los hermanos lo portan a hombros, tendido sobre el sudario y bajo el palio de respeto, precedido por los acólitos con los ciriales y los incensarios.",
					"El vía crucis del Cristo se celebra desde el LXXV aniversario de la hechura de la imagen (2023-2024): con ese motivo el Señor salió por primera vez en vía crucis por las calles de Motril, y desde entonces la cofradía lo ha mantenido cada Cuaresma.",
					"En 2026 el vía crucis recorrió la plaza de España, Puerta de Granada, San José Bajo, Señor de Junes, Ruiz, la avenida de San Agustín, García Pizarro, la plaza de Díaz Moreu, Catalanes, la plaza de Canalejas, Comedias, la plaza de la Trinidad y San Rafael, para volver por la plaza de España a la Iglesia Mayor."
				]
			},
			{
				"title": "Cartel y nuevos hermanos",
				"paragraphs": [
					"El sábado del triduo, tras la misa, se presenta el cartel que anuncia la estación de penitencia de ese año. El de 2026 fue una obra pictórica de María del Carmen Puentedura Bautista, realizada a partir de una fotografía de Natalia Ruiz Ruiz. Lo presentó Santiago Rodríguez, nieto de la pintora. Fue además un año histórico: por primera vez todas las cofradías y hermandades de Motril editaron el cartel de su estación de penitencia. En 2025, en cambio, el cartel se presentó el 22 de febrero en la Casa-Palacio Ruiz de Castro.",
					"El domingo, último día de cultos, se impone la medalla a los nuevos hermanos, que se incorporan así a la cofradía ante sus titulares, y se bendicen las medallas de todos los hermanos presentes. Ese mismo día el Grupo Joven celebra su Hora Santa ante el Santísimo Sacramento."
				]
			},
			{
				"title": "La Función Principal y el besapiés",
				"paragraphs": [
					"La Función Principal es la función solemne más importante de la cofradía. Se celebra el domingo del triduo cuaresmal, tras los días de preparación, con los hermanos congregados ante sus titulares.",
					"Al terminar la Función Principal, el Cristo en su Santo Sepulcro se expone en solemne y devoto besapiés. Los fieles se acercan a besar los pies del Señor muerto: un gesto antiguo de la piedad popular con el que se reconoce que su entrega en la cruz nos ha salvado y se le agradece su amor."
				]
			}
		],
		pending: {
			title: "Fechas y horarios",
			missing: "domingo de la Función Principal, días de los ejercicios de piedad y predicador de cada año.",
		},
		agendaLink: "Las fechas de cada año se publican en la Agenda.",
	},

	stabatMater: {
		title: "Stabat Mater del Viernes de Dolores",
		meta: {
			title: `Stabat Mater del Viernes de Dolores${suffix}`,
			description:
				"El Stabat Mater del Viernes de Dolores en Motril: origen en las fundaciones del cardenal Belluga, recuperación en 2004, desarrollo del acto y texto de la secuencia.",
			keywords: "Stabat Mater, Viernes de Dolores, Belluga, Motril, Iglesia Mayor, Nuestra Señora de los Dolores, concierto",
		},
		eyebrow: "Herencia de Belluga",
		lead: "Un acto devocional y musical que recoge, siglos después, la voluntad del cardenal Belluga de honrar con el canto a la Madre dolorosa.",
		origin: {
			title: "Origen: las fundaciones del cardenal Belluga",
			paragraphs: [
				"El cardenal Luis Antonio Belluga y Moncada (1662-1743), natural de Motril, dejó en sus fundaciones pías disposiciones para el culto en la capilla de Nuestra Señora de los Dolores, en la Iglesia Mayor. Las confirmó el papa Benedicto XIV por un breve dado en Roma el 10 de diciembre de 1741.",
				"Según ese breve, en la capilla debían celebrarse las dos fiestas anuales de esta advocación, el viernes de la Semana de Pasión y en septiembre. Además se fundó el rezo cantado del Stabat Mater todos los viernes del año por la mañana y todas las tardes de Cuaresma.",
				"Aquella capilla, llamada Real Capilla de los Dolores, desapareció en 1938 tras la explosión de un polvorín. El canto dejó de celebrarse y quedó en el olvido.",
			],
		},
		recovery: {
			title: "La recuperación en 2004",
			paragraphs: [
				"En 2004 el Ayuntamiento de Motril recuperó el canto del Stabat Mater en honor de Nuestra Señora de los Dolores, con la ayuda y la colaboración de la cofradía. Se debe sobre todo a don Antonio Peralta Gámez, investigador de la historia musical de la ciudad, que estudió la actividad musical de la antigua Colegiata y redescubrió la disposición del cardenal, confirmada por el breve de Benedicto XIV dado en Roma el 10 de diciembre de 1741.",
				"La recuperación adaptó el antiguo mandato semanal a una celebración anual. Se escogió el Viernes de Dolores por su significado dentro del calendario religioso y cofrade.",
			],
		},
		act: {
			title: "Cómo es el acto",
			paragraphs: [
				"Tras la misa del Viernes de Dolores, los hermanos llevan a Nuestra Señora de los Dolores en andas por la nave central de la Iglesia Mayor hasta las inmediaciones del altar mayor. Allí preside la interpretación musical. Terminado el acto, la imagen regresa a su lugar de culto.",
				"En los últimos años el acto ha ganado en desarrollo musical. En 2026, por ejemplo, tras la misa de las 20.00 horas oficiada por el consiliario, se interpretó a las 21.00 el \"Stabat Mater\" de Giovanni Battista Pergolesi a cargo de Odysée Spain, dirigida por Alejandro Galindo, con la mezzosoprano Susana Guerrero y la soprano María Jesús García. Mientras sonaba la música, la Virgen recorrió la nave central hasta el altar mayor y, al terminar, regresó al baptisterio.",
				"Así, la música no es solo una expresión artística. Se interpreta en presencia de la imagen que representa el sufrimiento de María, y adquiere un sentido de oración.",
			],
		},
		collaboration: {
			title: "Colaboración con el Ayuntamiento",
			paragraphs: [
				"Desde entonces la cofradía y el Ayuntamiento de Motril, a través de su Concejalía de Cultura, colaboran cada año en su organización. Esta colaboración une la devoción de la cofradía con el patrimonio cultural de la ciudad: el canto que fundó el cardenal Belluga es hoy una de las citas musicales de la Cuaresma motrileña.",
				"Desde entonces se ha celebrado cada Viernes de Dolores, una edición por año. En 2023, por ejemplo, la Schola Pueri Cantores de la Catedral de Granada interpretó el \"Crucifixus\" de Dante Andreo con la Orquesta de Cámara Mediterránea, y la soprano Solomía Antonyak y el contratenor Stephen Díaz cantaron el \"Stabat Mater\" de Pergolesi. En 2028 se celebrará la vigésima quinta edición: veinticinco años del canto recuperado.",
				"En marzo de 2018, la cofradía y el Ayuntamiento organizaron en la Iglesia Mayor un concierto de música sacra con obras de Bach y Haendel y el Stabat Mater de Antonio Vivaldi, a cargo de la Orquesta de Cámara Ciudad de Atarfe, dirigida por José Antonio Guerrero, y la soprano Estela Araceli Vicente. Se celebró ante las imágenes titulares de las cofradías, ya dispuestas para la Semana Santa.",
			],
		},
		text: {
			title: "El texto del Stabat Mater",
			paragraphs: [
				"El Stabat Mater es una secuencia medieval, un canto sobre la Madre que está de pie junto a la cruz. Toma su nombre de las primeras palabras en latín, \"Stabat Mater dolorosa\". Se atribuye tradicionalmente al franciscano Jacopone da Todi, del siglo XIII, aunque la autoría no es segura.",
				"El poema contempla a María junto a la cruz de su Hijo, tal como la presenta el Evangelio de san Juan (Jn 19, 25), y pide compartir su dolor y su fe. Con los siglos, numerosos compositores lo han puesto en música. La liturgia lo ha asociado a la memoria de Nuestra Señora de los Dolores.",
			],
		},

		lxxv: {
			title: "La XXV edición, en 2028",
			paragraphs: [
				"La edición de 2028 tendrá carácter excepcional, con la participación de coro y acompañamiento musical, dentro del LXXV aniversario de la bendición de Nuestra Señora de los Dolores. Será la edición vigésima quinta.",
			],
		},
	},

	dolores15: {
		title: "Festividad de los Dolores Gloriosos de la Virgen María",
		meta: {
			title: `Festividad de los Dolores Gloriosos, 15 de septiembre${suffix}`,
			description:
				"Solemnes cultos y besamanos a Nuestra Señora de los Dolores el 15 de septiembre, festividad de los Dolores Gloriosos de la Virgen María, en la Iglesia Mayor de Motril.",
			keywords: "15 de septiembre, Dolores Gloriosos, Nuestra Señora de los Dolores, besamanos, misa solemne, Motril, cofradía",
		},
		eyebrow: "15 de septiembre",
		lead: "Cada 15 de septiembre la cofradía celebra la festividad de los Dolores Gloriosos de la Virgen María, la fiesta principal de su titular mariana.",
		sections: [
			{
				"title": "Festividad de los Dolores Gloriosos de Nuestra Señora",
				"paragraphs": [
					"La festividad de los Dolores Gloriosos de Nuestra Señora (o de la Virgen de los Dolores) se celebra cada 15 de septiembre, justo un día después de la Exaltación de la Santa Cruz. Conmemora el sufrimiento de María unido al de Jesús, visto desde la esperanza de la Resurrección.",
					"La cofradía vive esta jornada como la gran fiesta de su titular mariana y la honra con solemnes cultos en la Iglesia Mayor de la Encarnación. La fiesta tiene raíces antiguas en Motril: las fundaciones del cardenal Belluga ya establecieron que en la capilla de los Dolores se celebraran dos fiestas anuales de esta advocación, una de ellas en septiembre."
				]
			},
			{
				"title": "Origen y significado",
				"paragraphs": [
					"Los siete dolores. La festividad recuerda momentos clave de la vida y la Pasión de Jesús: la profecía de Simeón, la huida a Egipto, la pérdida de Jesús en el Templo, el encuentro en el camino del Calvario, la crucifixión y muerte, el descendimiento de la cruz y la sepultura.",
					"Tradición histórica. La Orden de los Siervos de María, los Servitas, impulsó su conmemoración desde el siglo XIII. El papa Pío VII extendió la fiesta a toda la Iglesia en 1814, y en 1913 san Pío X la fijó el 15 de septiembre.",
					"Diferencia con el Viernes de Dolores. El 15 de septiembre es la memoria litúrgica de Nuestra Señora de los Dolores en el calendario actual, mientras que el Viernes de Dolores, el viernes anterior al Domingo de Ramos, mantiene una fuerte devoción popular vinculada a la Semana Santa. En Motril la cofradía lo celebra con el Stabat Mater."
				]
			},
			{
				"title": "Los cultos y el besamanos",
				"paragraphs": [
					"Ese día la Virgen se presenta en un altar de cultos, vestida para la ocasión y con su corona de salida procesional. Al terminar la misa solemne, Nuestra Señora de los Dolores queda expuesta en devoto besamanos: los fieles se acercan a besar sus manos y a confiarle sus intenciones.",
					"La festividad es también ocasión para la vida de la cofradía: en ella han jurado sus cargos algunas de sus juntas de gobierno."
				]
			}
		],

		pending: {
			title: "Horarios",
			missing: "hora de la misa solemne.",
		},
		agendaLink: "Los horarios de cada año se publican en la Agenda.",
	},

	corpus: {
		title: "Corpus Christi",
		meta: {
			title: `Corpus Christi y Hermandad Sacramental${suffix}`,
			description:
				"Participación de la Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores en el Corpus Christi de Motril, como Hermandad Sacramental de la Iglesia Mayor.",
			keywords: "Corpus Christi, Hermandad Sacramental, Santísimo Sacramento, Motril, Iglesia Mayor, procesión",
		},
		eyebrow: "Hermandad sacramental",
		lead: "La cofradía acompaña al Santísimo Sacramento en la solemnidad del Corpus Christi, como Hermandad Sacramental de la Iglesia Mayor.",
		sections: [
			{
				"title": "Una hermandad sacramental",
				"paragraphs": [
					"Desde 2007 la cofradía es Hermandad Sacramental de la Iglesia Mayor de Nuestra Señora de la Encarnación. Con ello continúa la tradición de la Esclavitud del Santísimo Sacramento, la cofradía más antigua de Motril, establecida en esa iglesia en diciembre de 1534.",
					"La vida de la cofradía, centrada en el Santo Sepulcro y en los Dolores de la Virgen, tiene así también una dimensión eucarística."
				]
			},
			{
				"title": "El Corpus Christi en Motril",
				"paragraphs": [
					"El Corpus Christi es la solemnidad en que la Iglesia adora públicamente a Jesucristo presente en la Eucaristía. En Motril los templos cierran sus puertas para celebrar una única misa en la Iglesia Mayor de la Encarnación, a la que acuden la representación del Ayuntamiento y todas las hermandades y cofradías de la ciudad, sacramentales, penitenciales y de gloria.",
					"Tras la misa sale la procesión de la Sagrada Custodia, abierta por la cruz parroquial y seguida por las representaciones de las hermandades con sus estandartes. Los fieles forman pasillo al paso del Santísimo y, a lo largo del recorrido, hermandades y particulares levantan altares. La cofradía colabora con la parroquia en la organización de la procesión y en diversas ocasiones ha levantado su propio altar, como el de 2026, presidido por imágenes del Niño Jesús y de la Virgen y con un cuadro del triunfo de la Eucaristía. En el paso de la custodia suelen ir los candelabros de plata de la Real Capilla de los Dolores, que se salvaron de la explosión de 1938."
				]
			},
			{
				"title": "La procesión de las Espigas",
				"paragraphs": [
					"La procesión de las Espigas se celebra el domingo siguiente al Corpus Christi, en la infraoctava del Corpus, que en Motril se conoce también como \"Corpus chico\". La organiza la sección de la Adoración Nocturna de Motril, fundada en 1912, que desde entonces ha dado especial protagonismo a esta fiesta.",
					"La noche del sábado los adoradores velan al Santísimo en la Iglesia Mayor de la Encarnación por turnos, con la oración inicial, la presentación de los adoradores, vísperas y lecturas. De madrugada se rezan laudes, hacia las 6.30 h, y se reparten espigas de trigo entre los fieles.",
					"A las 7.00 h el Santísimo sale de la Iglesia Mayor. Abren el cortejo la bandera de la Adoración Nocturna y la \"bacalá\" de la cofradía, que representa su carácter de Hermandad Sacramental. Siguen los fieles en dos filas, con velas y espigas en las manos, el presidente de la Adoración Nocturna, que dirige los rezos y cánticos, y el incensario. El párroco, revestido de capa pluvial, porta la custodia pequeña bajo palio.",
					"El cortejo sube a los barrios altos de la ciudad, con paradas de oración y bendición en las iglesias y casas de hermandad del recorrido y en los altares que levantan los vecinos. El momento central llega en la escalinata de la ermita de Nuestra Señora de las Angustias, donde, desde lo más alto de Motril, el sacerdote bendice con el Santísimo los campos, los frutos de la tierra y el mar y toda la ciudad.",
					"En 2026 la procesión salió en la madrugada del domingo 14 de junio. Se detuvo en la iglesia de la Visitación, en la casa hermandad de Nuestro Padre Jesús del Gran Poder, en la ermita de las Angustias, donde a las 7.45 h se bendijeron los campos, en la casa hermandad de Nuestro Padre Jesús del Perdón y en la iglesia del Carmen. Pasadas las 8.30 h volvió por la puerta norte a la Iglesia Mayor, donde a las 9.00 h se celebró la misa."
				]
			},
			{
				"title": "Procesión claustral con los jóvenes",
				"paragraphs": [
					"El 21 de junio de 2026 los jóvenes de la cofradía celebraron en la Iglesia Mayor una procesión claustral con el Santísimo Sacramento: una procesión eucarística por el interior del templo, a la manera de las antiguas procesiones de Minerva, con las que las hermandades sacramentales honraban al Santísimo en torno al Corpus Christi.",
					"Tras la adoración ante el Santísimo expuesto en el altar mayor, el Señor recorrió las naves acompañado por los jóvenes, que vivieron así de cerca la dimensión eucarística de la cofradía como Hermandad Sacramental de la Iglesia Mayor."
				]
			}
		],
		pending: {
			title: "Fechas y horarios",
			missing: "día y hora de la procesión y forma de participación de los hermanos (cuerpo de acólitos, insignias, cirios).",
		},
		agendaLink: "Las fechas de cada año se publican en la Agenda.",
	},





	common: {
		back: "Volver al calendario de cultos",
		agendaButton: "Ver la Agenda",
	},
};

export default translations;

const suffix = " | Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril";

const translations = {
	index: {
		title: "Titulares",
		eyebrow: "Sagradas imágenes",
		lead: "El Santísimo Sacramento, el Santo Sepulcro, Nuestra Señora de los Dolores y María Santísima de la Caridad.",
		meta: {
			title: `Titulares${suffix}`,
			description: "Los titulares de la Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril: el Santísimo Sacramento, el Santo Sepulcro (Cristo Yacente de Domingo Sánchez Mesa), Nuestra Señora de los Dolores de Antonio Illanes y María Santísima de la Caridad.",
			keywords: "titulares, Cristo Yacente, Nuestra Señora de los Dolores, Santísimo Sacramento, María Santísima de la Caridad, cofradía Motril",
		},
		intro: {
			title: "Nuestros titulares",
			paragraphs: [
				"La cofradía da culto a Nuestro Señor Jesucristo Yacente en su Santa Sepultura y a Nuestra Señora de los Dolores, que procesionan juntos cada Viernes Santo en el Santo Entierro, la procesión oficial de Motril.",
				"Como Hermandad Sacramental de la Iglesia Mayor de la Encarnación, la cofradía rinde también culto al Santísimo Sacramento. Y el Grupo Joven tiene su propia titular, María Santísima de la Caridad.",
			],
		},
		cards: {
			sacramento: { title: "Santísimo Sacramento", summary: "Hermandad Sacramental de la Iglesia Mayor desde 2007, heredera de la Esclavitud del Santísimo Sacramento de 1534." },
			yacente: { title: "Nuestro Señor Jesucristo Yacente en su Santa Sepultura", summary: "Talla de Domingo Sánchez Mesa, bendecida el 21 de marzo de 1948." },
			dolores: { title: "Nuestra Señora de los Dolores", summary: "Imagen de Antonio Illanes, bendecida el 1 de abril de 1952." },
			caridad: { title: "María Santísima de la Caridad", summary: "Titular del Grupo Joven, obra de Israel Cornejo Sánchez (2024)." },
		},
	},

	sacramento: {
		title: "Santísimo Sacramento",
		eyebrow: "Eucaristía",
		lead: "La cofradía es Hermandad Sacramental de la Iglesia Mayor de la Encarnación y heredera de la Esclavitud del Santísimo Sacramento, la corporación más antigua de Motril.",
		meta: {
			title: `Santísimo Sacramento${suffix}`,
			description: "La Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores, Hermandad Sacramental de la Iglesia Mayor de Motril desde 2007 y heredera de la Esclavitud del Santísimo Sacramento de 1534.",
			keywords: "Santísimo Sacramento, Hermandad Sacramental, Esclavitud del Santísimo Sacramento, 1534, Corpus Christi, procesión de las Espigas, Iglesia Mayor de la Encarnación, Motril",
		},
		facts: {
			title: "Ficha",
			items: [
				{ term: "Título", value: "Hermandad Sacramental de la Iglesia Mayor de la Encarnación" },
				{ term: "Desde", value: "2007" },
				{ term: "Herencia", value: "Esclavitud del Santísimo Sacramento (diciembre de 1534)" },
				{ term: "Sede", value: "Iglesia Mayor de Nuestra Señora de la Encarnación, Motril" },
				{ term: "Cultos", value: "Corpus Christi y procesión de las Espigas", href: "/cultos/corpus-christi" },
			],
		},
		sections: [
			{
				id: "historia",
				title: "Historia",
				paragraphs: [
					"La devoción a Jesús Sacramentado es la más antigua de las que se organizaron en Motril. Según la documentación conservada, la primera cofradía instituida en la ciudad fue la Esclavitud del Santísimo Sacramento, establecida en la Iglesia Mayor de la Encarnación en diciembre de 1534.",
					"La Esclavitud se dedicaba al culto eucarístico de la parroquia: el cuidado del Santísimo, su acompañamiento en las procesiones y la solemnidad del Corpus Christi. Celebraba además cada año una función religiosa el día de San Sebastián, el 20 de enero, a la que la tradición atribuía carácter votivo por la protección del santo frente a las epidemias de peste que sufrió la villa en el siglo XVI.",
					"En 1721 la hermandad renovó sus constituciones, aprobadas por el arzobispo de Granada don Francisco Perea y Porras. Motril no fue un caso aislado: en toda la costa granadina surgieron en aquellos siglos hermandades del Santísimo, como las de Guájar Faragüit (1567), Lobres (1607), Gualchos e Itrabo (1673), Albuñol (1740) o Almuñécar (1765).",
					"La Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores es heredera de esta tradición. Desde hace años colabora con la parroquia en el Corpus Christi y, en 2007, asumió el título de Hermandad Sacramental de la Iglesia Mayor, haciéndose cargo de las funciones de la antigua hermandad del Santísimo Sacramento de la parroquia.",
				],
			},
			{
				id: "eucaristia",
				title: "La Eucaristía, centro de la vida de la cofradía",
				paragraphs: [
					"La Iglesia católica cree que en la Eucaristía Jesucristo está verdadera, real y sustancialmente presente, con su cuerpo, su sangre, su alma y su divinidad, bajo las especies del pan y del vino consagrados. Por eso los fieles lo adoran en la celebración de la misa y fuera de ella, en el sagrario, en la exposición del Santísimo y en las procesiones eucarísticas.",
					"La dimensión sacramental une los dos grandes cultos de la cofradía. El Cristo que contempla muerto en su Santa Sepultura es el mismo que vive resucitado y permanece entre los hombres en el Sacramento del altar. Junto a Él, la cofradía honra a su Madre dolorosa.",
				],
			},
			{
				id: "signos",
				title: "Signos sacramentales de la cofradía",
				paragraphs: [
					"El carácter sacramental se hace visible en los cortejos de la cofradía. La \"bacalá\", bordada en oro y con el escudo de la cofradía en su parte inferior, es la insignia que identifica a la corporación como hermandad sacramental. Figura en la procesión del Viernes Santo y acompaña a la procesión de las Espigas.",
					"En el Corpus Christi la cofradía acompaña cada año al Santísimo en el cortejo procesional y levanta además su propio altar en el recorrido de la procesión.",
				],
			},
			{
				id: "cultos",
				title: "Cultos",
				paragraphs: [
					"El Corpus Christi es la solemnidad en la que la Iglesia adora públicamente a Jesucristo presente en la Eucaristía. En Motril se celebra con una única misa en la Iglesia Mayor, a la que acuden todas las hermandades y cofradías de la ciudad, y con la procesión de la Sagrada Custodia por las calles del centro. La cofradía participa corporativamente y colabora con la parroquia en su organización.",
					"Una semana después, de madrugada, sale la procesión de las Espigas, que recorre los barrios altos de la ciudad para bendecir los campos y los frutos de la tierra. La Adoración Nocturna sale con su bandera, el sacerdote porta la custodia pequeña y los fieles alumbran el camino con velas. La \"bacalá\" de la cofradía acompaña el cortejo.",
				],
				figures: ["corpusEntrada", "altarCorpus2026Noche"],
				links: [{ label: "Corpus Christi", href: "/cultos/corpus-christi" }],
			},			{
				id: "imagenes-antiguas",
				title: "Imágenes antiguas",
				paragraphs: [],
				images: ["corpus1985"],
			},

		],
	},

	cristoYacente: {
		title: "Nuestro Señor Jesucristo Yacente en su Santa Sepultura",
		eyebrow: "Sánchez Mesa, 1948",
		lead: "Talla del escultor granadino Domingo Sánchez Mesa, bendecida el 21 de marzo de 1948. Con ella volvió a salir el Santo Entierro después de la Guerra Civil.",
		meta: {
			title: `Santo Sepulcro (Cristo Yacente)${suffix}`,
			description: "Nuestro Señor Jesucristo Yacente en su Santa Sepultura, obra de Domingo Sánchez Mesa (1948): historia, descripción de la imagen, restauración de 2008-2009 y cultos.",
			keywords: "Cristo Yacente, Domingo Sánchez Mesa, Santo Sepulcro, Santo Entierro, restauración 2009, Motril",
		},
		facts: {
			title: "Ficha",
			items: [
				{ term: "Autor", value: "Domingo Sánchez Mesa (Churriana de la Vega, 1903 – Granada, 1989)" },
				{ term: "Encargo", value: "16 de septiembre de 1947" },
				{ term: "Bendición", value: "21 de marzo de 1948" },
				{ term: "Primera salida", value: "Viernes Santo, 26 de marzo de 1948" },
				{ term: "Material", value: "Madera de pino tallada y policromada; ojos de cristal" },
				{ term: "Medidas", value: "1,62 m" },
				{ term: "Restauración", value: "2008-2009, por José Joaquín Fijo León y Almudena Fernández García" },
				{ term: "Paso", value: "Urna del Santo Sepulcro", href: "/patrimonio/artistico/paso-santo-sepulcro" },
			],
		},
		sections: [
			{
				id: "historia",
				title: "Historia",
				paragraphs: [
					"La Guerra Civil dejó a la cofradía sin imágenes, sin retablos y sin capillas. El 30 de junio de 1947 un grupo de antiguos fundadores, con muchos jóvenes cofrades, reorganizó la corporación, y su primera tarea fue dotarse de una nueva imagen del Señor muerto para recuperar el Santo Entierro.",
					"Por mediación del párroco de la Iglesia Mayor, el encargo recayó en el escultor granadino Domingo Sánchez Mesa. Las condiciones de la hechura se fijaron el 16 de septiembre de 1947: el precio fue de 7.000 pesetas, con un anticipo de 2.000, y el escultor se comprometía a entregar la imagen terminada el 15 de marzo de 1948.",
					"El Cristo fue bendecido solemnemente por don Salvador Huertas Baena el 21 de marzo de 1948. Cinco días después, el Viernes Santo 26 de marzo, salió por primera vez por las calles de Motril, en una urna dorada y cubierto con un sudario de tul. Fue la única imagen titular de la cofradía en aquella primera salida de posguerra, y con ella volvieron a la calle las procesiones penitenciales de la ciudad.",
					"Desde 1982 el Cristo recibe culto dentro de su urna en una capilla de la Iglesia Mayor de la Encarnación, que se bendijo remozada en junio de 2005 con un retablo de mármol.",
				],
				images: ["primeraSalidaYacente1948"],
			},
			{
				id: "imagen",
				title: "La imagen",
				paragraphs: [
					"Sánchez Mesa talló una imagen de tamaño natural y talla completa, de 1,62 metros, en madera de pino, y la entregó con su policromía terminada. Representa el cuerpo de Cristo muerto, ya descendido de la cruz y depositado en el sepulcro, tal como lo narran los evangelios.",
					"La cabeza se inclina ligeramente hacia la derecha. Los ojos, de cristal, y la boca quedan entreabiertos, mostrando el rictus sereno de la muerte. El escultor evitó el dramatismo y buscó el equilibrio entre la verdad anatómica, la quietud y la belleza, en la línea de los grandes maestros de la escuela granadina, José de Mora y Pedro de Mena, que él mismo estudió.",
					"La imagen fue concebida para ser contemplada dentro de una urna, en horizontal y desde muy cerca. El sudario está hecho de arpillera encolada, como reveló el estudio radiológico de 2009. Hoy la urna, repujada en plata, permite ver al Señor desde todos los ángulos durante la procesión.",
				],
				gallery: ["yacenteEstudio2", "yacenteEstudio3", "yacenteEstudio4"],
			},
			{
				id: "restauracion",
				title: "Restauración de 2008-2009",
				paragraphs: [
					"Entre noviembre de 2008 y marzo de 2009 la imagen fue restaurada en Sevilla por José Joaquín Fijo León y Almudena Fernández García, en dependencias de la parroquia de Santa María Magdalena. El estado general era bueno: la urna la había protegido del polvo, de la manipulación y de los cambios bruscos de humedad y temperatura, y los daños se debían sobre todo al envejecimiento natural de los materiales.",
					"Primero se desinsectó la talla. Durante dos meses permaneció en una bolsa hermética en la que el oxígeno se sustituyó por nitrógeno, hasta eliminar cualquier insecto xilófago. Después se estudió con rayos X, que mostraron que Sánchez Mesa había asegurado los ensambles con puntillas.",
					"Los restauradores fijaron la policromía levantada con cola, papel de seda y espátula térmica, y limpiaron la superficie respetando la pátina original, parte esencial del color que quiso el escultor. La suciedad se concentraba en los brazos, por la manipulación de la imagen.",
					"Se reparó la grieta del ensamble del hombro derecho, se sellaron pequeñas fisuras del cabello y se reintegraron las pérdidas de color. También se cambió el perno de sujeción de la espalda, que desgastaba la madera, por un sistema de acero inoxidable. El 21 de marzo de 2009 el Cristo restaurado se presentó al público en la capilla de la Hermandad de la Quinta Angustia, en la Magdalena de Sevilla, antes de volver a Motril.",
				],
				gallery: ["yacenteRestauracion01", "yacenteRestauracion02", "yacenteRestauracion03", "yacenteRestauracion05", "yacenteRestauracion07", "yacenteRestaurado2009", "yacenteRx1", "yacenteRx2", "yacenteRx3"],
			},
			{
				id: "autor",
				title: "El autor: Domingo Sánchez Mesa",
				paragraphs: [
					"Domingo Sánchez Mesa nació en Churriana de la Vega (Granada) el 1 de febrero de 1903, en una familia sencilla y muy religiosa. Desde niño modelaba figuras con el barro de la acequia y reproducía en su casa los altares de la iglesia del pueblo. Con catorce años entró como aprendiz en el taller del imaginero Eduardo Espinosa, en Granada, y completó su formación en la Escuela de Artes y Oficios.",
					"Estudió con devoción la obra de los grandes maestros granadinos y andaluces: los Mora, Pedro de Mena, Alonso Cano, Siloé y Ruiz del Peral. De ellos aprendió no solo las formas de los paños y de la anatomía, sino también la policromía. Tallaba directamente sobre el bloque de madera y cuidaba que cada imagen fuera a la vez obra de arte y objeto de devoción.",
					"Su relación con Motril comenzó en 1934, cuando varios encargos importantes le llevaron a trasladarse con su familia a la ciudad. Aquí proyectó y realizó el kiosco de la Música del paseo, con grandes relieves de compositores y figuras alegóricas, y talló su primer Crucificado de tamaño natural, para las religiosas dominicas, además de otras imágenes para la parroquia de la Divina Pastora. Casi todas se perdieron en 1936.",
					"Tras la guerra instaló su estudio en Granada, primero en la Carrera del Darro y después en la calle Ánimas, hasta que en 1952 se trasladó a la calle Buensuceso. Motril siguió siendo uno de sus principales destinos: además del Cristo Yacente, salieron de su taller para la ciudad el Cristo del Gran Poder (1943), el Cristo de la Buena Muerte (1954) y el Cristo del Perdón (1957), entre otras imágenes, así como el retablo de la capilla del Sagrario de la Iglesia Mayor de la Encarnación.",
					"Trabajó también para Granada, donde talló el Cristo de la Expiración de los Escolapios y el grupo de la Oración en el Huerto, y para Almuñécar, Jaén, Málaga, Vélez-Málaga, Córdoba y otros lugares de Andalucía. Murió en Granada el 2 de junio de 1989. En 2006 el Ayuntamiento de Granada le concedió, a título póstumo, la Medalla de Oro al Mérito de la Ciudad.",
				],
				images: ["retratoSanchezMesa"],
			},
			{
				id: "cultos",
				title: "Cultos",
				paragraphs: [
					"El Santo Sepulcro recibe culto todo el año en su capilla de la Iglesia Mayor de la Encarnación. Ante Él y ante Nuestra Señora de los Dolores se celebra cada tercer domingo de mes la misa de hermandad, y en Cuaresma la cofradía organiza sus ejercicios de piedad y la Función Principal.",
					"El Viernes Santo procesiona en su urna en el Santo Entierro, la procesión oficial de Motril, acompañado por los hermanos nazarenos, la Corporación municipal y la ciudad.",
				],
				links: [
					{ label: "Cultos de la cofradía", href: "/cultos" },
					{ label: "El Santo Entierro", href: "/santo-entierro" },
				],
			},
		],
	},

	virgenDolores: {
		title: "Nuestra Señora de los Dolores",
		eyebrow: "Antonio Illanes, 1951",
		lead: "Imagen del imaginero sevillano Antonio Illanes Rodríguez, bendecida el 1 de abril de 1952. Desde entonces acompaña a su Hijo cada Viernes Santo.",
		meta: {
			title: `Nuestra Señora de los Dolores${suffix}`,
			description: "Nuestra Señora de los Dolores, obra de Antonio Illanes Rodríguez (1951), bendecida el 1 de abril de 1952: historia, descripción de la imagen, ajuar y cultos.",
			keywords: "Nuestra Señora de los Dolores, Antonio Illanes, Dolorosa, Motril, Santo Entierro, escudo del cardenal Belluga",
		},
		facts: {
			title: "Ficha",
			items: [
				{ term: "Autor", value: "Antonio Illanes Rodríguez (Umbrete, 1901 – Sevilla, 1976)" },
				{ term: "Hechura", value: "1951" },
				{ term: "Bendición", value: "1 de abril de 1952" },
				{ term: "Primera salida", value: "Viernes Santo, 11 de abril de 1952" },
				{ term: "Tipo", value: "Imagen de vestir, con las manos entrelazadas" },
				{ term: "Paso", value: "Palio repujado en plata, de los talleres de Hijos de Juan Fernández", href: "/patrimonio/artistico/paso-virgen-de-los-dolores" },
				{ term: "Festividad", value: "15 de septiembre", href: "/cultos/dolores-15-septiembre" },
			],
		},
		sections: [
			{
				id: "historia",
				title: "Historia",
				paragraphs: [
					"Antes de la guerra la cofradía veneraba una imagen dolorosa en un altar de la nave del Evangelio de la Iglesia Mayor. Desapareció en 1936, como casi todo el patrimonio religioso de Motril. Recuperar el culto a la Virgen de los Dolores, una advocación muy ligada a la historia de la Iglesia Mayor desde los tiempos del cardenal Belluga, fue desde entonces uno de los grandes anhelos de los cofrades.",
					"En 1951 un grupo de devotos donó a la cofradía una nueva imagen, encargada al imaginero sevillano Antonio Illanes Rodríguez. Fue bendecida el 1 de abril de 1952, víspera del triduo de Cuaresma de la cofradía, en un altar de cultos junto al Cristo en su Santo Sepulcro, y quedó expuesta a la veneración de todo el pueblo.",
					"El Viernes Santo 11 de abril de 1952 salió por primera vez en procesión, bajo palio. Lo hizo sobre el paso de la antigua dolorosa, que se había salvado de las llamas por estar guardado en el almacén de un hermano, y con las vestiduras bordadas de la imagen desaparecida, que su antigua camarera había conservado en su casa. Fue la primera imagen mariana bajo palio que se incorporó a la Semana Santa de Motril después de la guerra.",
				],
				images: ["altarBendicionDolorosa1952", "primeraSalidaDolorosa1952"],
			},
			{
				id: "imagen",
				title: "La imagen",
				paragraphs: [
					"Es una imagen de vestir, de la escuela sevillana del siglo XX. Su rostro, de facciones regulares, expresa un dolor contenido e interior, más que gesticulante, en sintonía con el carácter sobrio del Santo Entierro. Fiel a la traza con la que fue concebida, tiene las manos entrelazadas, gesto que acentúa la aflicción de la Madre, y en ellas sostiene la corona de espinas de su Hijo.",
					"Lleva un puñal clavado en el pecho. Recuerda la profecía del anciano Simeón al presentar a Jesús en el templo: \"y a ti misma una espada te traspasará el alma\" (Lc 2,35). De los siete dolores de la Virgen, el de la muerte y sepultura de su Hijo es el que la cofradía contempla el Viernes Santo. Corona su cabeza la corona de Reina.",
				],
				gallery: ["doloresEstudio2", "doloresEstudio3", "doloresEstudio4"],
			},
			{
				id: "ajuar",
				title: "Ajuar",
				paragraphs: [
					"Su vestidor, Abraham Ortega Moreno, la viste en la salida procesional con una saya de bordados en oro, con motivos florales, angelotes y la corona del Redentor.",
					"Entre sus joyas destaca el escudo del cardenal Belluga, en plata de ley sobredorada, obra del orfebre sevillano Joaquín Ossorio Martínez, que se le ofreció en 2012 con motivo del 350 aniversario del nacimiento del cardenal. Con él la imagen actual hace visible la memoria del gran devoto de los Dolores en Motril. Luce también un medallón de plata con los siete puñales que atraviesan el corazón de la Virgen, labrado en los talleres de Moreno Romera; el fajín que le donó en 2023 el general de brigada Juan Carlos Medina Fernández, hermano honorario de la cofradía; y la Medalla de Oro de Motril, que el Ayuntamiento concedió a la cofradía en 2019.",
				],
				images: ["doloresSalida"],
				links: [{ label: "El cardenal Belluga y la Real Capilla de los Dolores", href: "/cofradia/historia/cardenal-belluga" }],
			},
			{
				id: "autor",
				title: "El autor: Antonio Illanes Rodríguez",
				paragraphs: [
					"Antonio Illanes Rodríguez nació en Umbrete (Sevilla) el 9 de octubre de 1901. Se formó en la Escuela de Artes y Oficios de Sevilla con el escultor Francisco Marco, a quien siempre consideró su maestro, y completó su formación con una beca en París. En 1929 el rey Alfonso XIII le impuso la Orden Civil por su trabajo para la Exposición Iberoamericana de Sevilla.",
					"Su obra más conocida es la imaginería para las hermandades de Semana Santa, sobre todo tras la guerra, cuando tantas imágenes tuvieron que reponerse. En Sevilla son suyos el Cristo de las Aguas, con el que obtuvo en 1942 el primer premio de la Exposición de Arte Sacro de Madrid, Nuestro Padre Jesús de la Victoria y Nuestra Señora de la Paz, de la Hermandad de la Paz, Nuestro Padre Jesús de las Penas de San Roque y la Virgen de las Tristezas de la Vera-Cruz. Trabajó también para Morón de la Frontera, Dos Hermanas, Andújar, Ciudad Real y muchas otras localidades.",
					"Fue además escultor de temas profanos en bronce, piedra y madera, académico de la Real Academia de Bellas Artes de Santa Isabel de Hungría y autor de varios libros de recuerdos, como Del viejo estudio y Del nuevo estudio. Murió en Sevilla el 2 de mayo de 1976.",
				],
				images: ["illanesTrabajando1930"],
			},
			{
				id: "cultos",
				title: "Cultos",
				paragraphs: [
					"El 15 de septiembre, festividad de los Dolores Gloriosos de la Virgen María, la cofradía celebra la fiesta de su titular con solemnes cultos en la Iglesia Mayor.",
					"Cada Viernes de Dolores la imagen preside el canto del Stabat Mater, heredero de los cultos que el cardenal Belluga fundó en la antigua capilla de los Dolores. El Viernes Santo procesiona bajo palio en el Santo Entierro, tras el paso del Santo Sepulcro.",
				],
				links: [
					{ label: "Festividad del 15 de septiembre", href: "/cultos/dolores-15-septiembre" },
					{ label: "Stabat Mater del Viernes de Dolores", href: "/cultos/stabat-mater" },
				],
			},
			{
				id: "lxxv",
				title: "LXXV aniversario",
				lxxv: true,
				paragraphs: [
					"Entre abril de 2027 y abril de 2028 la cofradía conmemora los setenta y cinco años de la bendición de Nuestra Señora de los Dolores con un programa de culto, formación y caridad.",
				],
				links: [{ label: "LXXV aniversario de Nuestra Señora de los Dolores", href: "/lxxv-aniversario" }],
			},
			{
				id: "memoria",
				title: "La imagen anterior",
				paragraphs: [
					"Entre 1931 y 1936 la cofradía sacaba el Viernes Santo, como su Dolorosa, a Nuestra Señora de la Soledad, que recibía culto en su capilla de la Iglesia Mayor: en la capilla de los Dolores de Belluga había entonces un lienzo, no una imagen de talla. La Soledad desapareció al comienzo de la guerra. La imagen de Illanes recogió aquella devoción y la continúa hasta hoy.",
				],
				images: ["dolorosaAntiguaAltar1930"],
			},
		],
	},

	caridad: {
		title: "María Santísima de la Caridad",
		eyebrow: "Grupo Joven",
		lead: "Titular del Grupo Joven de la cofradía, obra del escultor veleño Israel Cornejo Sánchez.",
		meta: {
			title: `María Santísima de la Caridad${suffix}`,
			description: "María Santísima de la Caridad, titular del Grupo Joven de la Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril, obra de Israel Cornejo Sánchez (2024).",
			keywords: "María Santísima de la Caridad, Israel Cornejo, Grupo Joven, procesión, Motril, cofradía",
		},
		facts: {
			title: "Ficha",
			items: [
				{ term: "Autor", value: "Israel Cornejo Sánchez, escultor de Vélez-Málaga" },
				{ term: "Entrega", value: "Marzo de 2024" },
				{ term: "Procedencia", value: "Donación de un hermano de la cofradía" },
				{ term: "Titular de", value: "Grupo Joven de la cofradía", href: "/cofradia/grupo-joven" },
				{ term: "Salida", value: "Un sábado de Cuaresma, con el Grupo Joven, desde 2024" },
			],
		},
		sections: [
			{
				id: "jovenes",
				title: "La titular de los jóvenes",
				paragraphs: [
					"María Santísima de la Caridad es la titular del Grupo Joven. En torno a ella los jóvenes de la cofradía rezan, se forman y aprenden a vivir la hermandad. Su advocación une a la Virgen con la caridad, uno de los fines de la cofradía, y recuerda a los jóvenes que la devoción a María se hace concreta en el servicio a los demás.",
					"Su advocación recuerda además a la Hermandad de Caridad del Santo Sepulcro, fundada en Motril en 1816, que daba culto a Jesucristo en su Santo Sepulcro y socorría a los pobres: una de las corporaciones cuya devoción y tradición recoge la cofradía.",
					"En palabras del hermano mayor, David Correa Galeote, la imagen \"quiere acercar a los más jóvenes al mundo cofrade\" tal como lo entiende la cofradía.",
				],
				figures: ["caridadAltar", "caridadPerfil"],
				links: [{ label: "El Grupo Joven", href: "/cofradia/grupo-joven" }],
			},
			{
				id: "historia",
				title: "Historia",
				paragraphs: [
					"La imagen llegó a la cofradía en los primeros días de marzo de 2024, gracias a la donación de un hermano. Ese mismo año la cofradía decidió salir con ella en procesión con el Grupo Joven en los días previos a la Semana Santa, una procesión de penitencia \"en pequeño\", en la que los niños y jóvenes aprenden lo que significa y representa en la calle una estación de penitencia.",
					"El éxito de aquella primera salida hizo que se repitiera. En 2025 la procesión salió de la Iglesia Mayor el sábado 5 de abril, acompañada por los grupos jóvenes de otras hermandades de Motril con sus estandartes. La Virgen, portada al hombro por una cuadrilla de jóvenes hermanos, fue recibida por la alcaldesa en la puerta del Ayuntamiento, donde el capataz le ofreció una \"levantá\". Delante del cuerpo de acólitos marchaban los más pequeños tocando las carracas, instrumento propio de la Cuaresma.",
					"Para aquella salida la vistió el hermano Abraham Ortega, con una saya cedida por el cofrade Carlos Gustavo Fernández Páramo y un manto bordado donado por varios hermanos. En 2026 volvió a salir el sábado 21 de marzo.",
				],
				images: ["caridadProcesion2026"],
			},
			{
				id: "autor",
				title: "El autor: Israel Cornejo Sánchez",
				paragraphs: [
					"Israel Cornejo Sánchez nació en Vélez-Málaga en 1979. Se formó en talla en madera y dorado en la Escuela de Arte San Telmo de Málaga y estudió en la Universidad de Málaga. Su primera obra fue una imagen de la Virgen para Cieza, en el año 2000, y su primer encargo en su ciudad natal fue para la cofradía de los Vigías de Vélez-Málaga.",
					"Desde entonces su obra ha llegado a numerosas hermandades andaluzas y de otras regiones. En Málaga ha realizado, entre otras, el grupo del Santo Traslado (2011) y María Santísima de la Candelaria; en Granada, Nuestra Señora de los Remedios para la Hermandad de los Estudiantes (2005); y en Caravaca de la Cruz, la Virgen de la Piedad (2012). María Santísima de la Caridad, entregada a la cofradía en marzo de 2024, es su obra para el Grupo Joven del Santo Sepulcro.",
				],
				figures: ["caridadRostro", "caridadBusto"],
			},

		],
	},
};

export default translations;

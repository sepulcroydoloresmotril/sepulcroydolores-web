const site = "Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril";

const translations = {
	common: {
		programNote:
			"Programa previsto según la Memoria de actos del LXXV aniversario, pendiente de la aprobación de la autoridad eclesiástica. Las fechas y los actos pueden variar.",
		pendingDate: "[PEND] Fecha por determinar",
		seeProgram: "Ver el programa completo",
		pendingHours: "horarios de los actos",
		pendingPlace: "lugar",
	},
	index: {
		title: "LXXV Aniversario de la bendición de Nuestra Señora de los Dolores",
		meta: {
			title: `LXXV Aniversario de Nuestra Señora de los Dolores | ${site}`,
			description:
				"Año de Gracia en torno a Nuestra Señora de los Dolores, de Antonio Illanes, bendecida el 1 de abril de 1952: cultos, formación y caridad entre abril de 2027 y abril de 2028.",
			keywords:
				"LXXV aniversario, Nuestra Señora de los Dolores, Motril, Antonio Illanes, bendición 1952, salida extraordinaria, Cofradía del Santo Sepulcro",
		},
		eyebrow: "Año de Gracia 2027-2028",
		lead: "Desde el 1 de abril de 2027 hasta el 7 de abril de 2028, la cofradía prevé celebrar el LXXV aniversario de la bendición de la imagen de Nuestra Señora de los Dolores.",
		sense: {
			title: "El sentido del aniversario",
			paragraphs: [
				"El 1 de abril de 1952, víspera del solemne triduo de Cuaresma de la cofradía, se bendijo en Motril la imagen de Nuestra Señora de los Dolores, obra del imaginero sevillano Antonio Illanes. Después se expuso a la veneración de todo el pueblo.",
				"Con aquella bendición la corporación cumplía el anhelo de volver a venerar esta secular advocación junto a Cristo en su Santo Sepulcro, tras la pérdida de la imagen anterior al comienzo de la Guerra Civil. El 11 de abril de ese mismo año, la Virgen de los Dolores se incorporaba a la Semana Santa de Motril como imagen mariana destinada a procesionar bajo palio.",
				"Setenta y cinco años después, la Junta de Gobierno promueve este Año de Gracia en torno a la mirada maternal de la imagen, con el sentir de hermanos, portadores, camareras y fieles. Los actos se articulan en siete ejes, que van del jueves de Pascua de 2027 al Viernes de Dolores de 2028.",
			],
		},
		pillars: {
			title: "Siete ejes",
			intro: "Como siete son los dolores de la Virgen y siete los puñales que atraviesan su corazón, el programa del aniversario se ordena en siete ejes. Todos parten del culto, que vertebra el resto de actividades, y se extienden entre el 1 de abril de 2027 y el Viernes de Dolores de 2028.",
			items: [
				{
					title: "Cultos y celebraciones litúrgicas",
					text: "El eje que vertebra todo el aniversario: el besamanos extraordinario que lo abre, el triduo de septiembre, el rezo de la Corona Dolorosa y la misa de acción de gracias que lo clausura.",
				},
				{
					title: "Caridad y obra social",
					text: "Recupera el espíritu de las fundaciones pías del cardenal Belluga, pensadas para socorrer a niños, enfermos, pobres y estudiantes, con las becas de material escolar para las Escuelas del Ave María como iniciativa principal.",
				},
				{
					title: "Formación cofrade",
					text: "Un ciclo de charlas de formación cristiana que, desde el Evangelio, presenta a María como modelo de fe, de oración, de caridad y de fraternidad.",
				},
				{
					title: "Juventud",
					text: "Los jóvenes son el presente de la cofradía y quienes custodiarán mañana su devoción y su patrimonio: el aniversario quiere darles un lugar propio en la vida de la hermandad.",
				},
				{
					title: "Historia, patrimonio y cultura",
					text: "Estudiar, conservar y dar a conocer el legado espiritual, histórico y artístico de la devoción a los Dolores en Motril, con conferencias, una exposición y publicaciones.",
				},
				{
					title: "El cardenal Belluga y su devoción mariana",
					text: "Profundizar en las raíces de una devoción anterior a la imagen actual: la capilla de los Dolores que Belluga fundó en la Iglesia Mayor y la tradición del Stabat Mater.",
				},
				{
					title: "Salida extraordinaria",
					text: "El 18 de septiembre de 2027, si lo autoriza la autoridad eclesiástica, Nuestra Señora de los Dolores saldrá en procesión extraordinaria: la gran manifestación pública de fe y de gratitud del aniversario.",
				},
			],
			becasText: "Conozca las becas de material escolar del Ave María",
		},
		dates: {
			title: "Fechas clave",
			items: [
				{ term: "Apertura", value: "Besamanos extraordinario del 1 al 3 de abril de 2027" },
				{ term: "Salida extraordinaria", value: "Sábado 18 de septiembre de 2027, sujeta a autorización eclesiástica" },
				{ term: "Clausura", value: "Misa de acción de gracias el 7 de abril de 2028, Viernes de Dolores" },
			],
		},
		status: {
			title: "Programa previsto",
			text: "La Memoria de actos se somete a la aprobación de la autoridad eclesiástica. Hasta entonces, todo lo que aquí se publica es programa previsto y puede cambiar.",
		},
		cards: {
			title: "Explore el aniversario",
			items: [
				{ title: "Programa de actos", summary: "Calendario completo de los siete ejes." },
				{ title: "Cultos extraordinarios", summary: "Besamanos, misa de apertura, corona dolorosa, triduo y misa de clausura." },
				{ title: "Salida extraordinaria", summary: "El principal acto externo del aniversario, previsto el 18 de septiembre de 2027." },
				{ title: "Formación: María, modelo de fe", summary: "Cuatro charlas de formación cristiana a partir del Evangelio." },
				{ title: "Conferencias", summary: "El cardenal Belluga, los antecedentes de la cofradía y la Dolorosa en Andalucía." },
				{ title: "Exposición \"Stabat Mater Dolorosa\"", summary: "Cuatro ámbitos para recorrer la historia de la devoción." },
				{ title: "Publicación y documental", summary: "Libro conmemorativo y documental sobre el Stabat Mater con Telemotril." },
			],
		},
		antecedentTitle: "Otro aniversario reciente",
		antecedentText: "El aniversario de Nuestro Padre Jesús en su Santo Sepulcro (2023-2024) es otra efeméride de la cofradía.",
		antecedentLink: "Ver los aniversarios en la historia de la cofradía",
	},
	programa: {
		title: "Programa de actos del LXXV aniversario",
		meta: {
			title: `Programa de actos del LXXV aniversario | ${site}`,
			description:
				"Calendario previsto de los siete ejes del LXXV aniversario de Nuestra Señora de los Dolores: cultos, caridad, formación, juventud, historia y patrimonio, Belluga y salida extraordinaria.",
			keywords: "programa LXXV aniversario, calendario, Nuestra Señora de los Dolores, Motril, siete ejes",
		},
		eyebrow: "Calendario de actos",
		lead: "Siete ejes de actos, del 1 de abril de 2027 (jueves de Pascua) al 7 de abril de 2028 (Viernes de Dolores).",
		axes: [
			{
				id: "eje-1",
				title: "Eje 1. Cultos y celebraciones litúrgicas",
				intro: "Pilar vertebrador del aniversario, en el que se integra el resto de las actividades.",
				href: "/lxxv-aniversario/cultos",
				items: [
					{ date: "1 al 3 de abril de 2027", title: "Besamanos extraordinario", text: "En la Iglesia Mayor de la Encarnación, en la fecha en que hace 75 años se bendijo la imagen." },
					{ date: "3 de abril de 2027", title: "Misa solemne de inicio del aniversario", text: "Culmen de las tres jornadas de besamanos, en la sede canónica." },
					{ date: "Tercer domingo de cada mes", title: "Misas de hermandad y corona dolorosa", text: "Rezo de la corona dolorosa en la hora previa a la eucaristía mensual de la cofradía." },
					{ date: "30 de mayo de 2027", title: "Rezo público de la corona dolorosa", text: "Recorrido sencillo por los alrededores de la parroquia, con visita a la iglesia de la Victoria." },
					{ date: "15 al 17 de septiembre de 2027", title: "Triduo extraordinario", text: "Preparación espiritual de la salida extraordinaria, en torno a la solemnidad de los Dolores." },
					{ date: "21 de febrero", title: "Eucaristía por el alma del cardenal Belluga", text: "En la fecha próxima a su fallecimiento (22 de febrero de 1743); se prevé repetirla cada año." },
					{ date: "7 de abril de 2028", title: "Misa de clausura", text: "Eucaristía de acción de gracias en el Viernes de Dolores." },
				],
			},
			{
				id: "eje-2",
				title: "Eje 2. Caridad y obra social",
				intro: "Obra social \"Pías Fundaciones del Cardenal Belluga\", inspirada en el testamento del cardenal. La iniciativa principal son las becas de material escolar de las Escuelas del Ave María.",
				href: "/obra-social/becas-ave-maria",
				items: [
					{ date: "Durante el aniversario", title: "Becas de material escolar en las Escuelas del Ave María", text: "Para que los alumnos con menos recursos dispongan de lo necesario en igualdad de condiciones." },
					{ date: "Durante el aniversario", title: "Colaboración con Jesús Abandonado", text: "Compromiso económico estable con la asociación benéfico-social Ntra. Sra. de la Cabeza, que continuará tras el aniversario." },
					{ date: "Verano de 2027", title: "Gala benéfica", text: "Con el Ayuntamiento de Motril para la cesión de un espacio municipal. Lo recaudado se repartiría a partes iguales entre ambas entidades." },
					{ date: "Durante el aniversario", title: "Jornadas de convivencia y campaña informativa", text: "Para recaudar fondos y para que los hermanos puedan contribuir de forma específica." },
				],
			},
			{
				id: "eje-3",
				title: "Eje 3. Formación cofrade: \"María, modelo de fe\"",
				intro: "Cuatro charlas de formación cristiana a partir del Evangelio, con piezas audiovisuales.",
				href: "/lxxv-aniversario/formacion",
				items: [
					{ date: "[PEND] Fecha por determinar", title: "María al pie de la cruz: modelo de fe", text: "Fray Antonio Martín Blanco, O.A.R." },
					{ date: "[PEND] Fecha por determinar", title: "El Magníficat de María: una escuela de oración", text: "Rvdo. P. Alberto Sedano Rodríguez." },
					{ date: "[PEND] Fecha por determinar", title: "María en Caná: la caridad atenta a los demás", text: "Rvdo. P. José Ignacio Martínez Garzón." },
					{ date: "[PEND] Fecha por determinar", title: "María, ejemplo de hermandad", text: "Rvdo. P. Alejandro Anguís Rodríguez." },
				],
			},
			{
				id: "eje-4",
				title: "Eje 4. Juventud",
				intro: "Para fortalecer la presencia de los jóvenes en la vida de la cofradía.",
				href: "/lxxv-aniversario/programa",
				items: [
					{ date: "Julio de 2027", title: "Vigilia de oración ante el Santísimo", text: "Dirigida especialmente a los jóvenes, abierta a las demás hermandades de Motril y a otras realidades eclesiales." },
					{ date: "Navidad de 2027", title: "Campaña de Navidad a favor de Jesús Abandonado", text: "Recogida de alimentos no perecederos, productos de higiene y artículos de primera necesidad, y fomento del voluntariado." },
					{ date: "Durante el aniversario", title: "Participación juvenil en los actos", text: "La vocalía de juventud y el grupo joven promoverán la presencia de los jóvenes cofrades." },
				],
			},
			{
				id: "eje-5",
				title: "Eje 5. Historia, patrimonio y cultura",
				intro: "Para recuperar la memoria documental y el patrimonio de la devoción a la Virgen de los Dolores.",
				href: "/lxxv-aniversario/conferencias",
				items: [
					{ date: "Junio de 2027", title: "Presentación del cartel de la salida extraordinaria", text: "Tras la aprobación de la autoridad eclesiástica." },
					{ date: "[PEND] Fecha por determinar", title: "Ciclo de conferencias", text: "Belluga, antecedentes históricos de la cofradía y la Dolorosa en Andalucía." },
					{ date: "[PEND] Fecha por determinar", title: "Exposición \"Stabat Mater Dolorosa\"", text: "En colaboración con el Ayuntamiento de Motril, como colofón de la celebración." },
					{ date: "Tras el aniversario", title: "Publicación conmemorativa", text: "Reunirá los contenidos históricos, artísticos y testimoniales del aniversario." },
				],
			},
			{
				id: "eje-6",
				title: "Eje 6. El cardenal Belluga y su devoción mariana",
				intro: "Las raíces de una devoción anterior a la imagen actual: la capilla de Belluga y el canto del Stabat Mater.",
				href: "/lxxv-aniversario/publicaciones",
				items: [
					{ date: "Viernes de Dolores de 2028", title: "XXV edición del canto del Stabat Mater", text: "De acuerdo con la corporación municipal, tendrá carácter excepcional, con coro y acompañamiento musical." },
					{ date: "[PEND] Fecha por determinar", title: "Programa documental sobre el Stabat Mater", text: "En colaboración con Telemotril." },
				],
			},
			{
				id: "eje-7",
				title: "Eje 7. Salida extraordinaria",
				intro: "Principal acto externo del aniversario, sujeto a autorización eclesiástica.",
				href: "/lxxv-aniversario/salida-extraordinaria",
				items: [
					{ date: "Sábado 18 de septiembre de 2027", title: "Procesión extraordinaria de Nuestra Señora de los Dolores", text: "Vinculada a la obra social del aniversario, con una mesa de postulación durante el triduo preparatorio y el día de la salida." },
				],
			},
		],
		goTo: "Ir a la página de este eje",
	},
	cultos: {
		title: "Cultos extraordinarios del LXXV aniversario",
		meta: {
			title: `Cultos extraordinarios del LXXV aniversario | ${site}`,
			description:
				"Cultos previstos en el LXXV aniversario de Nuestra Señora de los Dolores: besamanos del 1 al 3 de abril de 2027, corona dolorosa, triduo de septiembre, misa por Belluga y misa de clausura.",
			keywords: "cultos extraordinarios, besamanos, triduo, corona dolorosa, misa de clausura, Nuestra Señora de los Dolores, Motril",
		},
		eyebrow: "Cultos solemnes",
		lead: "Los cultos son el pilar vertebrador del aniversario. Este es el programa previsto.",
		sections: [
			{
				id: "besamanos",
				date: "1 al 3 de abril de 2027",
				title: "Besamanos extraordinario",
				paragraphs: [
					"Del 1 al 3 de abril de 2027 se prevé un besamanos extraordinario a la imagen de Nuestra Señora de los Dolores en su sede canónica, la Iglesia Mayor de la Encarnación. Abrirá el aniversario en la fecha exacta en que, hace 75 años, se bendijo la imagen.",
					"La Virgen se venerará en un altar de cultos extraordinario y, por celebrarse en la semana de Pascua, se presentará excepcionalmente sin su característico terno de luto.",
				],
			},
			{
				id: "misa-inicio",
				date: "Sábado 3 de abril de 2027",
				title: "Misa solemne de inicio del aniversario",
				paragraphs: ["Se celebrará la eucaristía solemne de inicio en la sede canónica, como culmen de las tres jornadas de besamanos."],
			},
			{
				id: "misas-hermandad",
				date: "Tercer domingo de cada mes",
				title: "Misas de hermandad",
				paragraphs: [
					"Durante el año de aniversario se fomentará la participación de los hermanos y se promoverá el rezo de la corona dolorosa, junto con la comunidad parroquial, en la hora previa a la eucaristía que la cofradía celebra cada tercer domingo de mes.",
				],
			},
			{
				id: "corona-dolorosa",
				date: "30 de mayo de 2027",
				title: "Rezo público de la corona dolorosa",
				paragraphs: [
					"El 30 de mayo de 2027 se rezará la corona dolorosa, en recuerdo del germen devocional de la Orden Servita en Motril hacia 1670, para darla a conocer y fomentarla en la cofradía.",
					"El acto será sencillo, por los alrededores de la parroquia, con visita a la iglesia de la Victoria, antiguo colegio de los frailes mínimos donde comenzó su formación el cardenal Belluga. La imagen irá en las andas que se usan para el Stabat Mater, acompañada solo por una capilla musical.",
				],
			},
			{
				id: "triduo",
				date: "15 al 17 de septiembre de 2027",
				title: "Triduo extraordinario",
				paragraphs: [
					"Del 15 al 17 de septiembre de 2027 está previsto el triduo extraordinario, en torno a la fecha en que la cofradía celebra la solemnidad de los Dolores. Se invitará a distintos sacerdotes de la diócesis a reflexionar sobre la Virgen María y se instalará un altar de cultos presidido por la imagen.",
					"El triduo servirá de preparación espiritual para la salida extraordinaria, que se prevé con autorización eclesiástica.",
				],
			},
			{
				id: "belluga",
				date: "21 de febrero",
				title: "Eucaristía por el alma del cardenal Belluga",
				paragraphs: [
					"Cerca de la fecha de su fallecimiento (22 de febrero de 1743), la eucaristía de los cultos mensuales se ofrecerá por el alma del cardenal Belluga. Se pretende repetirla cada año, para recordar su vinculación con la devoción a Nuestra Señora de los Dolores en Motril.",
				],
			},
			{
				id: "clausura",
				date: "7 de abril de 2028",
				title: "Misa de clausura",
				paragraphs: [
					"El Viernes de Dolores, 7 de abril de 2028, se celebrará en la sede canónica la eucaristía de clausura, en acción de gracias por el año vivido en torno a la devoción a Nuestra Señora de los Dolores.",
					"Ese día se prevé también la XXV edición del canto del Stabat Mater, con carácter excepcional.",
				],
			},
		],
		pendingTitle: "Horarios",
		pendingMissing: "horarios y detalles de cada culto",
	},
	salida: {
		title: "Salida extraordinaria de Nuestra Señora de los Dolores",
		meta: {
			title: `Salida extraordinaria, 18 de septiembre de 2027 | ${site}`,
			description:
				"Salida procesional extraordinaria de Nuestra Señora de los Dolores, prevista el sábado 18 de septiembre de 2027 con motivo del LXXV aniversario de su bendición.",
			keywords: "salida extraordinaria, procesión, 18 de septiembre de 2027, Nuestra Señora de los Dolores, Motril, LXXV aniversario",
		},
		eyebrow: "Procesión extraordinaria",
		lead: "Prevista para el sábado 18 de septiembre de 2027, será el principal acto externo del aniversario.",
		sense: {
			title: "Una manifestación pública de fe",
			paragraphs: [
				"La salida, sujeta a la autorización eclesiástica correspondiente, se concibe como manifestación pública de fe y expresión de gratitud por los setenta y cinco años en que la imagen ha acompañado la vida espiritual de la cofradía y de tantos fieles de Motril.",
				"Recuerda el acontecimiento que origina la conmemoración: la bendición de la imagen el 1 de abril de 1952 y su incorporación a la Semana Santa, respondiendo al anhelo de recuperar el culto a una advocación muy ligada a la historia de la corporación.",
				"Tendrá una intención evangelizadora: anunciar la cercanía de Dios a quienes atraviesan situaciones de dolor, enfermedad, soledad o incertidumbre. Se prepara como prolongación de la oración y de la vida sacramental de la cofradía, y la participación de niños y jóvenes, junto a los hermanos veteranos, hará visible la continuidad de una comunidad que recibe un legado.",
			],
		},
		factsTitle: "Datos de la salida",
		facts: {
			date: "Fecha",
			dateValue: "Sábado 18 de septiembre de 2027 (prevista, sujeta a autorización eclesiástica)",
			itinerary: "Itinerario",
			schedule: "Horario",
			poster: "Cartel anunciador",
			posterNote: "Se presentará en junio de 2027, tras la aprobación de la autoridad eclesiástica.",
		},
		charity: {
			title: "Salida y obra social",
			paragraphs: [
				"La salida estará vinculada a la obra social del aniversario, para que la devoción expresada en la calle tenga continuidad en una ayuda concreta a quienes más lo necesitan. La cofradía fijará un presupuesto proporcionado a sus recursos.",
				"Se invitará a hermanos, participantes y colaboradores a acompañar su presencia con una aportación voluntaria, económica o de servicio, al proyecto asistencial de las Pías Fundaciones del Cardenal Belluga, mediante una mesa de postulación durante los días del triduo preparatorio y el día de la salida.",
			],
			becasText: "La iniciativa principal de la obra social son las becas de material escolar del Ave María.",
			becasLink: "Más información sobre las becas",
		},
	},
	formacion: {
		title: "Formación: María, modelo de fe",
		meta: {
			title: `Formación: María, modelo de fe | ${site}`,
			description:
				"Cuatro charlas de formación cristiana del LXXV aniversario sobre la Virgen María como modelo de fe, de oración, de caridad y de fraternidad, con sus piezas audiovisuales.",
			keywords: "formación cristiana, María modelo de fe, charlas, LXXV aniversario, Nuestra Señora de los Dolores, Motril",
		},
		eyebrow: "Catequesis mariana",
		lead: "La vocalía de formación propone cuatro charlas que parten del Evangelio para reflexionar sobre la Virgen María como modelo de fe, de oración, de caridad y de fraternidad.",
		talks: [
			{
				title: "María al pie de la cruz: modelo de fe",
				reading: "Evangelio de san Juan, Jn 19, 25-27",
				text: "Se contemplará a María junto a su Hijo y se reflexionará sobre las palabras que Jesús dirige a su madre y al discípulo amado. A la luz de esta escena, se verá cómo el ejemplo de María ayuda a vivir la fe también en los momentos de incertidumbre.",
				speaker: "Fray Antonio Martín Blanco, O.A.R., prior del convento de Ntra. Sra. de la Victoria de Motril",
				media: "Píldora audiovisual con el testimonio de los novicios agustinos que estudian en la Facultad de Teología de Granada.",
			},
			{
				title: "El Magníficat de María: una escuela de oración",
				reading: "Evangelio de san Lucas, Lc 1, 46-55",
				text: "Se reflexionará sobre el canto de alabanza de María en su encuentro con Isabel, y sobre la importancia de la vida de oración y su relación con lo que vivimos cada día, lo que alegra y lo que aún cuesta comprender.",
				speaker: "Rvdo. P. Alberto Sedano Rodríguez, párroco de las Angustias de Motril y vicario episcopal territorial de la Vicaría III de la Archidiócesis de Granada",
				media: "Testimonio audiovisual de la vida de oración de las Madres Agustinas Recoletas Nazarenas del Convento de la Visitación de Motril.",
			},
			{
				title: "María en Caná: la caridad atenta a los demás",
				reading: "Evangelio de san Juan, Jn 2, 1-11",
				text: "Se contemplará a María en las bodas de Caná, donde advierte que falta el vino y se lo hace saber a Jesús. Su ejemplo inspira a reconocer las necesidades de quienes nos rodean y a ayudarles con delicadeza y respeto a su dignidad.",
				speaker: "Rvdo. P. José Ignacio Martínez Garzón, párroco de la Encarnación y consiliario de la cofradía",
				media: "Pieza audiovisual con el testimonio misionero del Padre Blanco motrileño José Morales Maldonado, de la Sociedad de los Misioneros de África.",
			},
			{
				title: "María, ejemplo de hermandad",
				reading: "Evangelio de san Lucas, Lc 8, 19-21",
				text: "Se profundizará en la fraternidad cristiana como vínculo que nace de la fe y se fortalece al vivir el Evangelio. María, madre y discípula que acoge la Palabra, acompaña la reflexión sobre cómo hacer de la cofradía una familia de fe, con escucha, acogida, perdón y colaboración, y con especial atención a quienes se incorporan por primera vez o atraviesan situaciones de soledad.",
				speaker: "Rvdo. P. Alejandro Anguís Rodríguez, párroco de la Virgen del Carmen y consiliario de la Agrupación de Cofradías y Hermandades de Motril",
				media: "Píldora audiovisual con el testimonio de miembros de las juntas de gobierno de las cofradías y hermandades de la ciudad sobre el significado de pertenecer a una cofradía.",
			},
		],
		labels: { reading: "Lectura", speaker: "Imparte", media: "Pieza audiovisual", date: "Fecha" },
		pendingMissing: "fechas y lugar de las charlas",
		note: "Los ponentes son los previstos en la Memoria de actos del aniversario.",
	},
	conferencias: {
		title: "Ciclo de conferencias del LXXV aniversario",
		meta: {
			title: `Ciclo de conferencias del LXXV aniversario | ${site}`,
			description:
				"Conferencias previstas en el LXXV aniversario de Nuestra Señora de los Dolores: el cardenal Belluga, los antecedentes históricos de la cofradía y la Dolorosa en Andalucía.",
			keywords: "conferencias, cardenal Belluga, historia de la cofradía, Dolorosa en Andalucía, LXXV aniversario, Motril",
		},
		eyebrow: "Historia y devoción",
		lead: "Un ciclo de tres conferencias para profundizar en la titular mariana y en su contexto histórico, con especialistas en historia del arte, investigadores de la Semana Santa y conocedores de la trayectoria de la cofradía.",
		talks: [
			{
				title: "El cardenal Belluga y su legado en Motril",
				text: "Dará a conocer la figura del cardenal Belluga, desde sus orígenes motrileños hasta sus años en Roma, con atención a su devoción a Nuestra Señora de los Dolores y a su vínculo con la antigua capilla de la Virgen de los Dolores de la parroquia de la Encarnación.",
				speaker: "Prof. Francisco Posadas Chinchilla",
			},
			{
				title: "Antecedentes históricos de la Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores",
				text: "Centrará la mirada en los orígenes de la cofradía y en los principales momentos de su historia antigua hasta la fundación de la corporación actual, especialmente los relacionados con la imagen mariana.",
				speaker: "Domingo López Fernández, historiador motrileño",
			},
			{
				title: "Nuestra Señora de los Dolores en Andalucía, una devoción del presente, pasado y futuro",
				text: "Recorrerá distintas expresiones de la devoción a la Virgen de los Dolores en Andalucía, a través de la imaginería, la música y los cultos de Semana Santa, y concluirá en Motril, con una mirada al lugar que ocupa la titular en la vida de la cofradía.",
				speaker: "Carlos Medina González-Viedma, joven cofrade motrileño",
			},
		],
		labels: { speaker: "Imparte", date: "Fecha" },
		pendingMissing: "fechas y lugar de las conferencias",
		antecedentTitle: "Antecedente",
		antecedentText: "La cofradía ya celebró un ciclo de conferencias en 2024, con motivo del aniversario de Nuestro Padre Jesús en su Santo Sepulcro.",
		antecedentLink: "Ver los aniversarios en la historia de la cofradía",
	},
	exposicion: {
		title: "Exposición \"Stabat Mater Dolorosa\"",
		meta: {
			title: `Exposición "Stabat Mater Dolorosa" | ${site}`,
			description:
				"Exposición conmemorativa del LXXV aniversario: historia de Nuestra Señora de los Dolores, desde la Orden Servita en Motril hasta la imagen de Antonio Illanes, en cuatro ámbitos.",
			keywords: "exposición, Stabat Mater Dolorosa, Nuestra Señora de los Dolores, Belluga, ajuar, Motril, LXXV aniversario",
		},
		eyebrow: "Muestra conmemorativa",
		lead: "Una exposición para recorrer la historia de Nuestra Señora de los Dolores, desde la fundación de la Orden Servita en la ciudad hasta la incorporación de la Dolorosa de Antonio Illanes a la religiosidad popular motrileña.",
		intro: [
			"A través de documentos, fotografías, obras de arte y una selección de piezas de su ajuar, el visitante podrá conocer las circunstancias de la llegada de la imagen, su incorporación a la Semana Santa de Motril y la evolución de su culto.",
			"Se prevé realizarla en colaboración con el Ayuntamiento de Motril, en alguno de los recintos expositivos de la ciudad.",
		],
		ambitosTitle: "Los cuatro ámbitos",
		ambitos: [
			{ title: "Los antecedentes de la devoción", text: "Con la exposición de diversos escritos del cardenal Belluga." },
			{ title: "La Dolorosa a lo largo del tiempo", text: "Imágenes escultóricas y pictóricas de la Virgen Dolorosa, desde el periodo barroco hasta la actualidad." },
			{ title: "La imagen en 1952", text: "Fotografías en torno a la llegada de la Virgen a Motril y su evolución a lo largo de los años." },
			{ title: "El patrimonio de una devoción", text: "Parte del ajuar de Nuestra Señora de los Dolores, para ponerlo en valor, con el conjunto de tejidos que sobrevivieron a la Guerra Civil." },
		],
		factsTitle: "Fechas y lugar",
		facts: {
			date: "Fechas",
			dateValue: "En torno a febrero, como colofón de la celebración ([PEND] fecha por confirmar)",
			place: "Lugar",
			organizer: "Colaboración",
			organizerValue: "Ayuntamiento de Motril",
		},
	},
	publicaciones: {
		title: "Publicación conmemorativa y documental",
		meta: {
			title: `Publicación conmemorativa y documental | ${site}`,
			description:
				"Libro conmemorativo del LXXV aniversario de Nuestra Señora de los Dolores y documental sobre el Stabat Mater en colaboración con Telemotril.",
			keywords: "publicación conmemorativa, libro, documental, Stabat Mater, Telemotril, LXXV aniversario, Motril",
		},
		eyebrow: "Libro y documental",
		lead: "Dos proyectos para dejar una aportación duradera al conocimiento de Nuestra Señora de los Dolores y a la memoria de su devoción.",
		book: {
			title: "Publicación conmemorativa",
			paragraphs: [
				"Tras culminar el aniversario se prevé elaborar una publicación que reúna los principales contenidos históricos, artísticos y testimoniales recopilados durante la conmemoración, para facilitar la conservación y difusión de la memoria de la devoción.",
				"Incluirá lo siguiente:",
			],
			contents: [
				"Una reseña histórica de la imagen.",
				"Un estudio de su autoría y características artísticas.",
				"Una selección del patrimonio vinculado a su culto.",
				"Fotografías de distintas épocas.",
				"Testimonios de hermanos.",
				"Una crónica de los principales actos de 2027, con especial atención a la salida extraordinaria del 18 de septiembre.",
			],
			pendingMissing: "fecha de publicación y autores",
		},
		doc: {
			title: "Programa documental sobre el Stabat Mater",
			paragraphs: [
				"En colaboración con Telemotril, cadena local de la ciudad, se prevé realizar un montaje audiovisual sobre la historia de este acto de la Cuaresma motrileña.",
				"Contará con la participación del profesor Antonio Peralta, que puso de manifiesto la antigua existencia de este acto, de miembros del Área de Cultura del Ayuntamiento de Motril, de antiguos miembros de la Agrupación de Cofradías y de la cofradía, y del historiador Domingo López Fernández.",
				"Este documental enlaza con la XXV edición del canto del Stabat Mater, prevista con carácter excepcional el Viernes de Dolores de 2028.",
			],
			pendingMissing: "fecha de emisión",
		},
	},
	news: {
		title: "La cofradía prepara el LXXV aniversario de la bendición de Nuestra Señora de los Dolores",
		summary:
			"Del 1 de abril de 2027 al 7 de abril de 2028, la cofradía prevé celebrar un Año de Gracia con cultos, formación, caridad y una salida extraordinaria.",
		body: [
			"La Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores prevé celebrar el LXXV aniversario de la bendición de su titular mariana, obra de Antonio Illanes, bendecida el 1 de abril de 1952.",
			"El programa previsto se articula en siete ejes, entre el 1 de abril de 2027 y el 7 de abril de 2028, tantos como los dolores de la Virgen, con el culto como eje vertebrador. Incluye un besamanos extraordinario, el triduo de septiembre, una salida extraordinaria prevista el 18 de septiembre de 2027 y becas de material escolar de las Escuelas del Ave María.",
			"El programa está pendiente de la aprobación de la autoridad eclesiástica y puede sufrir cambios.",
		],
	},
	agenda: {
		besamanos: { title: "Besamanos extraordinario de Nuestra Señora de los Dolores", description: "Apertura del LXXV aniversario, en la fecha en que se bendijo la imagen en 1952." },
		inicio: { title: "Misa solemne de inicio del LXXV aniversario", description: "Culmen de las tres jornadas del besamanos extraordinario." },
		corona: { title: "Rezo público de la corona dolorosa", description: "Recorrido sencillo por los alrededores de la parroquia, con visita a la iglesia de la Victoria." },
		triduo: { title: "Triduo extraordinario a Nuestra Señora de los Dolores", description: "Preparación espiritual de la salida extraordinaria." },
		salida: { title: "Salida extraordinaria de Nuestra Señora de los Dolores", description: "Principal acto externo del aniversario, sujeto a autorización eclesiástica." },
		clausura: { title: "Misa de clausura del LXXV aniversario", description: "Eucaristía de acción de gracias en el Viernes de Dolores." },
		place: "Iglesia Mayor de la Encarnación, Motril",
	},
};

export default translations;

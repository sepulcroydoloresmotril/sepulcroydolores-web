import type esLxxv from "../es/lxxv";

const site = "Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril";

const translations: typeof esLxxv = {
	common: {
		programNote:
			"Planned programme according to the Memoria de actos (programme of events) for the 75th anniversary, pending approval by the ecclesiastical authority. Dates and events may change.",
		pendingDate: "[PEND] Date to be confirmed",
		seeProgram: "See the full programme",
		pendingHours: "times of the events",
		pendingPlace: "venue",
	},
	index: {
		title: "75th Anniversary of the Blessing of Nuestra Señora de los Dolores",
		meta: {
			title: `75th Anniversary of Nuestra Señora de los Dolores | ${site}`,
			description:
				"A Year of Grace around Nuestra Señora de los Dolores (Our Lady of Sorrows), by Antonio Illanes, blessed on 1 April 1952: worship, formation and charity between April 2027 and April 2028.",
			keywords:
				"75th anniversary, Nuestra Señora de los Dolores, Our Lady of Sorrows, Motril, Antonio Illanes, 1952 blessing, extraordinary procession, Cofradía del Santo Sepulcro",
		},
		eyebrow: "Year of Grace 2027-2028",
		lead: "From 1 April 2027 to 7 April 2028, the brotherhood plans to celebrate the 75th anniversary of the blessing of the image of Nuestra Señora de los Dolores (Our Lady of Sorrows).",
		sense: {
			title: "The meaning of the anniversary",
			paragraphs: [
				"On 1 April 1952, the eve of the brotherhood's solemn Lenten triduum, the image of Nuestra Señora de los Dolores, the work of the Seville sculptor Antonio Illanes, was blessed in Motril. It was then exhibited for the veneration of the whole town.",
				"With that blessing the brotherhood fulfilled its longing to venerate this age-old devotion once more beside Christ in his Holy Sepulchre, after the loss of the previous image at the start of the Civil War. On 11 April of that year, Our Lady of Sorrows joined the Holy Week of Motril as a Marian image made to process under a canopy.",
				"Seventy-five years later, the Junta de Gobierno (governing board) promotes this Year of Grace around the motherly gaze of the image, in keeping with the feelings of brothers, bearers, camareras (the women who care for the image) and faithful. The events are arranged in seven axes, from the Thursday of Easter week 2027 to the Friday of Sorrows 2028.",
			],
		},
		pillars: {
			title: "Seven axes",
			intro: "Just as the Virgin's sorrows are seven, and seven the swords that pierce her heart, the anniversary programme is arranged in seven axes. All of them start from worship, which holds the rest together, and they run from 1 April 2027 to the Friday of Sorrows 2028.",
			items: [
				{
					title: "Worship and liturgical celebrations",
					text: "The axis that holds the whole anniversary together: the extraordinary besamanos that opens it, the September triduum, the praying of the Corona Dolorosa and the Mass of thanksgiving that closes it.",
				},
				{
					title: "Charity and social work",
					text: "It revives the spirit of Cardinal Belluga's charitable foundations, created to help children, the sick, the poor and students, with school-supply grants for the Escuelas del Ave María as its main initiative.",
				},
				{
					title: "Formation",
					text: "A cycle of talks on Christian formation which, starting from the Gospel, presents Mary as a model of faith, prayer, charity and fellowship.",
				},
				{
					title: "Youth",
					text: "Young people are the brotherhood's present and those who will one day safeguard its devotion and heritage: the anniversary seeks to give them their own place in the life of the brotherhood.",
				},
				{
					title: "History, heritage and culture",
					text: "To study, preserve and share the spiritual, historical and artistic legacy of the devotion to the Sorrows in Motril, with lectures, an exhibition and publications.",
				},
				{
					title: "Cardinal Belluga and his Marian devotion",
					text: "To explore the roots of a devotion older than the present image: the chapel of the Sorrows that Belluga founded in the Iglesia Mayor and the tradition of the Stabat Mater.",
				},
				{
					title: "Extraordinary procession",
					text: "On 18 September 2027, with the permission of the Church authorities, Nuestra Señora de los Dolores will go out in an extraordinary procession: the anniversary's great public expression of faith and gratitude.",
				},
			],
			becasText: "Find out about the Ave María school-supply grants",
		},
		dates: {
			title: "Key dates",
			items: [
				{ term: "Opening", value: "Extraordinary besamanos, 1 to 3 April 2027" },
				{ term: "Extraordinary procession", value: "Saturday 18 September 2027, subject to ecclesiastical authorisation" },
				{ term: "Closing", value: "Mass of thanksgiving on 7 April 2028, Friday of Sorrows" },
			],
		},
		status: {
			title: "Planned programme",
			text: "The Memoria de actos is being submitted for approval by the ecclesiastical authority. Until then, everything published here is a planned programme and may change.",
		},
		cards: {
			title: "Explore the anniversary",
			items: [
				{ title: "Programme of events", summary: "The full calendar of the seven axes." },
				{ title: "Extraordinary worship", summary: "Besamanos, opening Mass, Corona Dolorosa, triduum and closing Mass." },
				{ title: "Extraordinary procession", summary: "The main public event of the anniversary, planned for 18 September 2027." },
				{ title: "Formation: Mary, model of faith", summary: "Four Christian formation talks based on the Gospel." },
				{ title: "Lectures", summary: "Cardinal Belluga, the brotherhood's historical background and Our Lady of Sorrows in Andalusia." },
				{ title: "Exhibition \"Stabat Mater Dolorosa\"", summary: "Four sections that trace the history of the devotion." },
				{ title: "Publication and documentary", summary: "A commemorative book and a documentary on the Stabat Mater with Telemotril." },
			],
		},
		antecedentTitle: "Another recent anniversary",
		antecedentText: "The anniversary of Nuestro Padre Jesús en su Santo Sepulcro (2023-2024) is another milestone in the brotherhood's life.",
		antecedentLink: "See the anniversaries in the brotherhood's history",
	},
	programa: {
		title: "Programme of events for the 75th anniversary",
		meta: {
			title: `Programme of events for the 75th anniversary | ${site}`,
			description:
				"Planned calendar of the seven axes of the 75th anniversary of Nuestra Señora de los Dolores: worship, charity, formation, youth, history and heritage, Belluga and the extraordinary procession.",
			keywords: "75th anniversary programme, calendar, Nuestra Señora de los Dolores, Motril, seven axes",
		},
		eyebrow: "Calendar of events",
		lead: "Seven axes of events, from 1 April 2027 (Thursday of Easter week) to 7 April 2028 (Friday of Sorrows).",
		axes: [
			{
				id: "eje-1",
				title: "Axis 1. Worship and liturgical celebrations",
				intro: "The backbone of the anniversary, into which the other activities are woven.",
				href: "/lxxv-aniversario/cultos",
				items: [
					{ date: "1 to 3 April 2027", title: "Extraordinary besamanos", text: "In the Iglesia Mayor de la Encarnación, on the very dates when the image was blessed 75 years ago." },
					{ date: "3 April 2027", title: "Solemn opening Mass of the anniversary", text: "The culmination of the three days of besamanos, in the canonical seat." },
					{ date: "Third Sunday of each month", title: "Brotherhood Masses and Corona Dolorosa", text: "Recitation of the Corona Dolorosa in the hour before the brotherhood's monthly Eucharist." },
					{ date: "30 May 2027", title: "Public recitation of the Corona Dolorosa", text: "A simple walk around the parish, with a visit to the church of La Victoria." },
					{ date: "15 to 17 September 2027", title: "Extraordinary triduum", text: "Spiritual preparation for the extraordinary procession, around the solemnity of Our Lady of Sorrows." },
					{ date: "21 February", title: "Eucharist for the soul of Cardinal Belluga", text: "Close to the date of his death (22 February 1743); it is intended to be repeated every year." },
					{ date: "7 April 2028", title: "Closing Mass", text: "Eucharist of thanksgiving on the Friday of Sorrows." },
				],
			},
			{
				id: "eje-2",
				title: "Axis 2. Charity and social work",
				intro: "The social work \"Pías Fundaciones del Cardenal Belluga\", inspired by the cardinal's will. The main initiative is the school-supply grants of the Escuelas del Ave María.",
				href: "/obra-social/becas-ave-maria",
				items: [
					{ date: "Throughout the anniversary", title: "School-supply grants at the Escuelas del Ave María", text: "So that pupils with fewer resources have what they need on equal terms." },
					{ date: "Throughout the anniversary", title: "Support for Jesús Abandonado", text: "A lasting financial commitment to the charitable association Ntra. Sra. de la Cabeza, continuing after the anniversary." },
					{ date: "Summer 2027", title: "Charity gala", text: "Together with Motril Town Council, for the use of a municipal venue. The proceeds would be shared equally between both organisations." },
					{ date: "Throughout the anniversary", title: "Community gatherings and information campaign", text: "To raise funds and so that members can contribute specifically." },
				],
			},
			{
				id: "eje-3",
				title: "Axis 3. Brotherhood formation: \"Mary, model of faith\"",
				intro: "Four Christian formation talks based on the Gospel, with audiovisual pieces.",
				href: "/lxxv-aniversario/formacion",
				items: [
					{ date: "[PEND] Date to be confirmed", title: "Mary at the foot of the cross: model of faith", text: "Fray Antonio Martín Blanco, O.A.R." },
					{ date: "[PEND] Date to be confirmed", title: "Mary's Magnificat: a school of prayer", text: "Rev. Fr Alberto Sedano Rodríguez." },
					{ date: "[PEND] Date to be confirmed", title: "Mary at Cana: charity attentive to others", text: "Rev. Fr José Ignacio Martínez Garzón." },
					{ date: "[PEND] Date to be confirmed", title: "Mary, an example of brotherhood", text: "Rev. Fr Alejandro Anguís Rodríguez." },
				],
			},
			{
				id: "eje-4",
				title: "Axis 4. Youth",
				intro: "To strengthen the presence of young people in the life of the brotherhood.",
				href: "/lxxv-aniversario/programa",
				items: [
					{ date: "July 2027", title: "Prayer vigil before the Blessed Sacrament", text: "Aimed especially at young people, and open to the other confraternities of Motril and to other Church groups." },
					{ date: "Christmas 2027", title: "Christmas campaign for Jesús Abandonado", text: "Collection of non-perishable food, hygiene products and basic necessities, and promotion of volunteering." },
					{ date: "Throughout the anniversary", title: "Youth participation in the events", text: "The youth board and the youth group will encourage young members to take part." },
				],
			},
			{
				id: "eje-5",
				title: "Axis 5. History, heritage and culture",
				intro: "To recover the documentary memory and the heritage of the devotion to Our Lady of Sorrows.",
				href: "/lxxv-aniversario/conferencias",
				items: [
					{ date: "June 2027", title: "Presentation of the poster for the extraordinary procession", text: "After approval by the ecclesiastical authority." },
					{ date: "[PEND] Date to be confirmed", title: "Lecture cycle", text: "Belluga, the brotherhood's historical background and Our Lady of Sorrows in Andalusia." },
					{ date: "[PEND] Date to be confirmed", title: "Exhibition \"Stabat Mater Dolorosa\"", text: "In collaboration with Motril Town Council, as the crowning event of the celebration." },
					{ date: "After the anniversary", title: "Commemorative publication", text: "It will gather the historical, artistic and personal contributions of the anniversary." },
				],
			},
			{
				id: "eje-6",
				title: "Axis 6. Cardinal Belluga and his Marian devotion",
				intro: "The roots of a devotion older than the present image: Belluga's chapel and the singing of the Stabat Mater.",
				href: "/lxxv-aniversario/publicaciones",
				items: [
					{ date: "Friday of Sorrows 2028", title: "25th edition of the Stabat Mater", text: "Agreed with the town council, it will be exceptional, with a choir and musical accompaniment." },
					{ date: "[PEND] Date to be confirmed", title: "Documentary on the Stabat Mater", text: "In collaboration with Telemotril." },
				],
			},
			{
				id: "eje-7",
				title: "Axis 7. Extraordinary procession",
				intro: "The main public event of the anniversary, subject to ecclesiastical authorisation.",
				href: "/lxxv-aniversario/salida-extraordinaria",
				items: [
					{ date: "Saturday 18 September 2027", title: "Extraordinary procession of Nuestra Señora de los Dolores", text: "Linked to the anniversary's social work, with a collection table during the preparatory triduum and on the day of the procession." },
				],
			},
		],
		goTo: "Go to the page for this axis",
	},
	cultos: {
		title: "Extraordinary worship for the 75th anniversary",
		meta: {
			title: `Extraordinary worship for the 75th anniversary | ${site}`,
			description:
				"Worship planned for the 75th anniversary of Nuestra Señora de los Dolores: besamanos from 1 to 3 April 2027, Corona Dolorosa, the September triduum, a Mass for Belluga and the closing Mass.",
			keywords: "extraordinary worship, besamanos, triduum, Corona Dolorosa, closing Mass, Nuestra Señora de los Dolores, Motril",
		},
		eyebrow: "Solemn worship",
		lead: "Worship is the backbone of the anniversary. This is the planned programme.",
		sections: [
			{
				id: "besamanos",
				date: "1 to 3 April 2027",
				title: "Extraordinary besamanos",
				paragraphs: [
					"An extraordinary besamanos (veneration of the image by kissing the hand) of Nuestra Señora de los Dolores is planned from 1 to 3 April 2027 in her canonical seat, the Iglesia Mayor de la Encarnación. It will open the anniversary on the exact date when the image was blessed 75 years ago.",
					"The Virgin will be venerated at an extraordinary worship altar and, because it falls in Easter week, she will exceptionally be shown without her usual mourning dress.",
				],
			},
			{
				id: "misa-inicio",
				date: "Saturday 3 April 2027",
				title: "Solemn opening Mass of the anniversary",
				paragraphs: ["The solemn opening Eucharist will be celebrated in the canonical seat, as the culmination of the three days of besamanos."],
			},
			{
				id: "misas-hermandad",
				date: "Third Sunday of each month",
				title: "Confraternity Masses",
				paragraphs: [
					"During the anniversary year, members will be encouraged to take part, and the recitation of the Corona Dolorosa will be promoted, together with the parish community, in the hour before the Eucharist that the brotherhood celebrates on the third Sunday of each month.",
				],
			},
			{
				id: "corona-dolorosa",
				date: "30 May 2027",
				title: "Public recitation of the Corona Dolorosa",
				paragraphs: [
					"On 30 May 2027 the Corona Dolorosa (Chaplet of the Seven Sorrows) will be prayed, in memory of the devotional beginnings of the Servite Order in Motril around 1670, to make it known and encourage it within the brotherhood.",
					"The act will be simple, around the parish, with a visit to the church of La Victoria, the former school of the Minim friars where Cardinal Belluga began his studies. The image will be carried on the andas (carrying platform) used for the Stabat Mater, accompanied only by a musical chapel.",
				],
			},
			{
				id: "triduo",
				date: "15 to 17 September 2027",
				title: "Extraordinary triduum",
				paragraphs: [
					"The extraordinary triduum is planned from 15 to 17 September 2027, around the date on which the brotherhood celebrates the solemnity of Our Lady of Sorrows. Priests of the diocese will be invited to reflect on the Virgin Mary, and a worship altar presided over by the image will be set up.",
					"The triduum will serve as spiritual preparation for the extraordinary procession, which is planned subject to ecclesiastical authorisation.",
				],
			},
			{
				id: "belluga",
				date: "21 February",
				title: "Eucharist for the soul of Cardinal Belluga",
				paragraphs: [
					"Close to the date of his death (22 February 1743), the Eucharist of the monthly worship will be offered for the soul of Cardinal Belluga. The intention is to repeat it every year, to recall his part in establishing the devotion to Nuestra Señora de los Dolores in Motril.",
				],
			},
			{
				id: "clausura",
				date: "7 April 2028",
				title: "Closing Mass",
				paragraphs: [
					"On the Friday of Sorrows, 7 April 2028, the closing Eucharist will be celebrated in the canonical seat, in thanksgiving for the year lived around the devotion to Nuestra Señora de los Dolores.",
					"The 25th edition of the singing of the Stabat Mater, exceptional in character, is also planned for that day.",
				],
			},
		],
		pendingTitle: "Times",
		pendingMissing: "times and details of each event",
	},
	salida: {
		title: "Extraordinary procession of Nuestra Señora de los Dolores",
		meta: {
			title: `Extraordinary procession, 18 September 2027 | ${site}`,
			description:
				"Extraordinary procession of Nuestra Señora de los Dolores, planned for Saturday 18 September 2027 for the 75th anniversary of her blessing.",
			keywords: "extraordinary procession, 18 September 2027, Nuestra Señora de los Dolores, Motril, 75th anniversary",
		},
		eyebrow: "Public act of faith",
		lead: "Planned for Saturday 18 September 2027, it will be the main public event of the anniversary.",
		sense: {
			title: "A public expression of faith",
			paragraphs: [
				"The procession, subject to the corresponding ecclesiastical authorisation, is conceived as a public expression of faith and of gratitude for the seventy-five years in which the image has accompanied the spiritual life of the brotherhood and of so many faithful in Motril.",
				"It recalls the event that gave rise to the commemoration: the blessing of the image on 1 April 1952 and its entry into Holy Week, answering the longing to restore worship of a devotion closely tied to the history of the brotherhood.",
				"It will have an evangelising purpose: to proclaim God's closeness to those going through pain, illness, loneliness or uncertainty. It is prepared as an extension of the brotherhood's prayer and sacramental life, and the participation of children and young people alongside veteran members will show the continuity of a community that receives a legacy.",
			],
		},
		factsTitle: "Details of the procession",
		facts: {
			date: "Date",
			dateValue: "Saturday 18 September 2027 (planned, subject to ecclesiastical authorisation)",
			itinerary: "Route",
			schedule: "Time",
			poster: "Announcement poster",
			posterNote: "It will be presented in June 2027, after approval by the ecclesiastical authority.",
		},
		charity: {
			title: "The procession and social work",
			paragraphs: [
				"The procession will be linked to the anniversary's social work, so that devotion shown in the street continues in concrete help for those most in need. The brotherhood will set a budget proportionate to its resources.",
				"Members, participants and collaborators will be invited to accompany their presence with a voluntary contribution, financial or in service, to the assistance project of the Pías Fundaciones del Cardenal Belluga, through a collection table during the days of the preparatory triduum and on the day of the procession.",
			],
			becasText: "The main initiative of the social work is the Ave María school-supply grants.",
			becasLink: "More about the grants",
		},
	},
	formacion: {
		title: "Formation: Mary, model of faith",
		meta: {
			title: `Formation: Mary, model of faith | ${site}`,
			description:
				"Four Christian formation talks for the 75th anniversary on the Virgin Mary as a model of faith, prayer, charity and brotherhood, with their audiovisual pieces.",
			keywords: "Christian formation, Mary model of faith, talks, 75th anniversary, Nuestra Señora de los Dolores, Motril",
		},
		eyebrow: "Marian catechesis",
		lead: "The formation board proposes four talks that start from the Gospel to reflect on the Virgin Mary as a model of faith, prayer, charity and brotherhood.",
		talks: [
			{
				title: "Mary at the foot of the cross: model of faith",
				reading: "Gospel of John, Jn 19:25-27",
				text: "Mary will be contemplated beside her Son, with a reflection on the words Jesus addresses to his mother and the beloved disciple. In the light of this scene, we will see how Mary's example helps us live our faith even in times of uncertainty.",
				speaker: "Fray Antonio Martín Blanco, O.A.R., prior of the convent of Ntra. Sra. de la Victoria in Motril",
				media: "A short audiovisual piece with the testimony of the Augustinian novices studying at the Faculty of Theology in Granada.",
			},
			{
				title: "Mary's Magnificat: a school of prayer",
				reading: "Gospel of Luke, Lk 1:46-55",
				text: "The talk will reflect on Mary's song of praise at her meeting with Elizabeth, and on the importance of a life of prayer and its relation to what we live each day, both what gladdens us and what we still find hard to understand.",
				speaker: "Rev. Fr Alberto Sedano Rodríguez, parish priest of Las Angustias in Motril and territorial episcopal vicar of Vicariate III of the Archdiocese of Granada",
				media: "An audiovisual testimony of the prayer life of the Augustinian Recollect Nazarene Sisters of the Convent of the Visitation in Motril.",
			},
			{
				title: "Mary at Cana: charity attentive to others",
				reading: "Gospel of John, Jn 2:1-11",
				text: "Mary will be contemplated at the wedding at Cana, where she notices that the wine has run out and tells Jesus. Her example inspires us to recognise the needs of those around us and to help them with delicacy and respect for their dignity.",
				speaker: "Rev. Fr José Ignacio Martínez Garzón, parish priest of La Encarnación and chaplain of the brotherhood",
				media: "An audiovisual piece with the missionary testimony of José Morales Maldonado, a White Father from Motril, of the Society of Missionaries of Africa.",
			},
			{
				title: "Mary, an example of brotherhood",
				reading: "Gospel of Luke, Lk 8:19-21",
				text: "The talk will explore Christian brotherhood as a bond that springs from faith and grows by living the Gospel. Mary, mother and disciple who welcomes the Word, accompanies a reflection on how to make the brotherhood a true family of faith, through listening, welcome, forgiveness and collaboration, with special care for those who join for the first time or go through loneliness.",
				speaker: "Rev. Fr Alejandro Anguís Rodríguez, parish priest of La Virgen del Carmen and chaplain of the Agrupación de Cofradías y Hermandades of Motril",
				media: "A short audiovisual piece with the testimony of members of the governing boards of the city's confraternities on what belonging to a brotherhood means.",
			},
		],
		labels: { reading: "Reading", speaker: "Speaker", media: "Audiovisual piece", date: "Date" },
		pendingMissing: "dates and venue of the talks",
		note: "The speakers are those foreseen in the anniversary's Memoria de actos.",
	},
	conferencias: {
		title: "Lecture cycle for the 75th anniversary",
		meta: {
			title: `Lecture cycle for the 75th anniversary | ${site}`,
			description:
				"Lectures planned for the 75th anniversary of Nuestra Señora de los Dolores: Cardinal Belluga, the brotherhood's historical background and Our Lady of Sorrows in Andalusia.",
			keywords: "lectures, Cardinal Belluga, brotherhood history, Our Lady of Sorrows in Andalusia, 75th anniversary, Motril",
		},
		eyebrow: "History and devotion",
		lead: "A cycle of three lectures to deepen our knowledge of the Marian image and its historical context, with art historians, Holy Week researchers and people who know the brotherhood's history.",
		talks: [
			{
				title: "Cardinal Belluga and his legacy in Motril",
				text: "It will present the figure of Cardinal Belluga, from his origins in Motril to his years in Rome, with attention to his devotion to Nuestra Señora de los Dolores and his link to the old chapel of Our Lady of Sorrows in the parish of La Encarnación.",
				speaker: "Prof. Francisco Posadas Chinchilla",
			},
			{
				title: "Historical background of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores",
				text: "It will focus on the brotherhood's origins and the main moments of its early history up to the founding of the present corporation, especially those related to the Marian image.",
				speaker: "Domingo López Fernández, historian from Motril",
			},
			{
				title: "Nuestra Señora de los Dolores in Andalusia, a devotion of the present, past and future",
				text: "It will survey different expressions of the devotion to Our Lady of Sorrows in Andalusia, through sacred art, music and Holy Week worship, and will end in Motril, looking at the place the titular image holds in the life of the brotherhood.",
				speaker: "Carlos Medina González-Viedma, young brotherhood member from Motril",
			},
		],
		labels: { speaker: "Speaker", date: "Date" },
		pendingMissing: "dates and venue of the lectures",
		antecedentTitle: "Background",
		antecedentText: "The brotherhood already held a lecture cycle in 2024, for the anniversary of Nuestro Padre Jesús en su Santo Sepulcro.",
		antecedentLink: "See the anniversaries in the brotherhood's history",
	},
	exposicion: {
		title: "Exhibition \"Stabat Mater Dolorosa\"",
		meta: {
			title: `Exhibition "Stabat Mater Dolorosa" | ${site}`,
			description:
				"Commemorative exhibition for the 75th anniversary: the history of Nuestra Señora de los Dolores, from the Servite Order in Motril to the image by Antonio Illanes, in four sections.",
			keywords: "exhibition, Stabat Mater Dolorosa, Nuestra Señora de los Dolores, Belluga, trousseau, Motril, 75th anniversary",
		},
		eyebrow: "Commemorative exhibition",
		lead: "An exhibition tracing the history of Nuestra Señora de los Dolores, from the founding of the Servite Order in the town to the arrival of Antonio Illanes's image in Motril's popular religiosity.",
		intro: [
			"Through documents, photographs, works of art and a selection of pieces from her trousseau, visitors will learn about the circumstances of the image's arrival, its place in the Holy Week of Motril and the development of her worship.",
			"It is planned in collaboration with Motril Town Council, in one of the town's exhibition venues.",
		],
		ambitosTitle: "The four sections",
		ambitos: [
			{ title: "The background of the devotion", text: "With various writings of Cardinal Belluga on display." },
			{ title: "Our Lady of Sorrows through time", text: "Sculptures and paintings of the Sorrowful Virgin from the Baroque period to the present." },
			{ title: "The image in 1952", text: "Photographs around the Virgin's arrival in Motril and how she has changed over the years." },
			{ title: "The heritage of a devotion", text: "Part of the trousseau of Nuestra Señora de los Dolores, to highlight its value, with the textiles that survived the Civil War." },
		],
		factsTitle: "Dates and venue",
		facts: {
			date: "Dates",
			dateValue: "Around February, as the crowning event of the celebration ([PEND] date to be confirmed)",
			place: "Venue",
			organizer: "In collaboration with",
			organizerValue: "Motril Town Council",
		},
	},
	publicaciones: {
		title: "Commemorative publication and documentary",
		meta: {
			title: `Commemorative publication and documentary | ${site}`,
			description:
				"Commemorative book for the 75th anniversary of Nuestra Señora de los Dolores and a documentary on the Stabat Mater in collaboration with Telemotril.",
			keywords: "commemorative publication, book, documentary, Stabat Mater, Telemotril, 75th anniversary, Motril",
		},
		eyebrow: "Print and film",
		lead: "Two projects to leave a lasting contribution to the knowledge of Nuestra Señora de los Dolores and to the memory of her devotion.",
		book: {
			title: "Commemorative publication",
			paragraphs: [
				"After the anniversary ends, a publication is planned that will gather the main historical, artistic and personal contributions collected during the commemoration, to help preserve and spread the memory of the devotion.",
				"It will include the following:",
			],
			contents: [
				"A historical outline of the image.",
				"A study of its authorship and artistic features.",
				"A selection of the heritage tied to her worship.",
				"Photographs from different periods.",
				"Testimonies from members.",
				"A chronicle of the main events of 2027, with special attention to the extraordinary procession of 18 September.",
			],
			pendingMissing: "publication date and authors",
		},
		doc: {
			title: "Documentary on the Stabat Mater",
			paragraphs: [
				"In collaboration with Telemotril, the town's local channel, an audiovisual piece is planned on the history of this Lenten ceremony in Motril.",
				"It will feature Professor Antonio Peralta, who brought to light the ceremony's ancient existence, members of the Culture Department of Motril Town Council, former members of the Agrupación de Cofradías and of the brotherhood, and the historian Domingo López Fernández.",
				"The documentary ties in with the 25th edition of the singing of the Stabat Mater, planned as an exceptional edition on the Friday of Sorrows 2028.",
			],
			pendingMissing: "broadcast date",
		},
	},
	news: {
		title: "The brotherhood prepares the 75th anniversary of the blessing of Nuestra Señora de los Dolores",
		summary:
			"From 1 April 2027 to 7 April 2028, the brotherhood plans a Year of Grace with worship, formation, charity and an extraordinary procession.",
		body: [
			"The Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores plans to celebrate the 75th anniversary of the blessing of its Marian titular image, the work of Antonio Illanes, blessed on 1 April 1952.",
			"The planned programme is arranged in seven axes, between 1 April 2027 and 7 April 2028, as many as the Virgin's sorrows, with worship as the axis that holds them together. It includes an extraordinary besamanos, the September triduum, an extraordinary procession planned for 18 September 2027 and school-supply grants at the Escuelas del Ave María.",
			"The programme is pending approval by the ecclesiastical authority and may change.",
		],
	},
	agenda: {
		besamanos: { title: "Extraordinary besamanos of Nuestra Señora de los Dolores", description: "Opening of the 75th anniversary, on the date the image was blessed in 1952." },
		inicio: { title: "Solemn opening Mass of the 75th anniversary", description: "The culmination of the three days of extraordinary besamanos." },
		corona: { title: "Public recitation of the Corona Dolorosa", description: "A simple walk around the parish, with a visit to the church of La Victoria." },
		triduo: { title: "Extraordinary triduum to Nuestra Señora de los Dolores", description: "Spiritual preparation for the extraordinary procession." },
		salida: { title: "Extraordinary procession of Nuestra Señora de los Dolores", description: "The main public event of the anniversary, subject to ecclesiastical authorisation." },
		clausura: { title: "Closing Mass of the 75th anniversary", description: "Eucharist of thanksgiving on the Friday of Sorrows." },
		place: "Iglesia Mayor de la Encarnación, Motril",
	},
};

export default translations;

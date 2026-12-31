const suffix = " | Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril";

const translations = {
	calendario: {
		title: "Calendar of worship",
		meta: {
			title: `Calendar of worship${suffix}`,
			description:
				"The liturgical year of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores in Motril: monthly Mass, Lent, Stabat Mater, Santo Entierro, Corpus Christi, 15 September and the dead.",
			keywords: "worship, calendar, brotherhood, Motril, Stabat Mater, Friday of Sorrows, Corpus Christi, third Sunday",
		},
		eyebrow: "Liturgical year",
		lead: "The brotherhood's year revolves around the Eucharist, the Passion of Christ and the Sorrows of his Mother. This is a summary of its acts of worship through the year.",
		timelineTitle: "The brotherhood's liturgical year",
		timelineNote: "The exact dates and times for each year are published in the Agenda.",
		timeline: [
			{
				date: "Third Sunday of each month",
				title: "Brotherhood Mass",
				text: "The brotherhood's monthly act of worship in the Iglesia Mayor de la Encarnación, preceded by the youth Holy Hour.",
			},
			{
				date: "Lent",
				title: "Spiritual exercises and Función Principal",
				text: "Lenten triduum, Way of the Cross of Christ, Función Principal and besapiés.",
			},
			{
				date: "Friday of Sorrows",
				title: "Stabat Mater",
				text: "A devotional concert before Nuestra Señora de los Dolores (Our Lady of Sorrows), heir to the foundations of Cardinal Belluga.",
			},
			{
				date: "Good Friday",
				title: "Santo Entierro",
				text: "Penitential procession with the Santo Sepulcro and Nuestra Señora de los Dolores, in the city's official procession.",
			},
			{
				date: "Corpus Christi",
				title: "Procession of the Blessed Sacrament",
				text: "The brotherhood takes part as the Sacramental Brotherhood of the Iglesia Mayor.",
			},
			{
				date: "15 September",
				title: "Feast of the Glorious Sorrows of the Virgin Mary",
				text: "Solemn worship and besamanos.",
			},
			{
				date: "November",
				title: "Requiem Mass",
				text: "Prayer for the deceased brothers and sisters. A Mass is also said for each member who dies.",
			},
			{
				date: "Third Sunday of every month",
				title: "Young people's Holy Hour",
				text: "Adoration of the Blessed Sacrament organised by the Youth Group, just before the monthly worship.",
			},
		],
		cardsTitle: "Each act of worship in detail",
		cards: {
			tercerDomingo: "Brotherhood Mass, youth Holy Hour and prayer for deceased members.",
			cuaresma: "Triduum, Way of the Cross, Función Principal and besapiés of Christ.",
			stabatMater: "Its origin in Belluga's foundations, its revival in 2004 and the text of the sequence.",
			dolores15: "Solemn Mass and besamanos of Nuestra Señora de los Dolores.",
			corpus: "The brotherhood as Sacramental Brotherhood of the Iglesia Mayor.",
		},
		agenda: {
			title: "This year's dates",
			text: "Times change every year. See the Agenda for the dates and times of upcoming acts of worship.",
			link: "Go to the Agenda",
		},
		lxxv: {
			title: "75th anniversary of the blessing of Nuestra Señora de los Dolores",
			text: "Between April 2027 and April 2028 extraordinary acts of worship are added to mark the anniversary.",
			link: "See the anniversary acts of worship",
		},
	},

	tercerDomingo: {
		title: "Monthly worship: the third Sunday",
		meta: {
			title: `Monthly worship on the third Sunday${suffix}`,
			description: "Monthly worship of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores in the Iglesia Mayor of Motril: the third-Sunday brotherhood Mass, the youth Holy Hour and prayer for deceased members.",
			keywords: "third Sunday, brotherhood Mass, youth Holy Hour, deceased members, requiem Mass, monthly worship, Motril, brotherhood",
		},
		eyebrow: "Brotherhood Mass",
		lead: "On the third Sunday of every month the brotherhood gathers around the Eucharist in its canonical seat.",
		sections: [
			{
				id: "misa",
				title: "The brotherhood Mass",
				paragraphs: [
					"On the third Sunday of every month the brotherhood holds its monthly worship in honour of its titular images in the Iglesia Mayor de Nuestra Señora de la Encarnación, its canonical seat. The brotherhood Mass gathers the members before the Santo Sepulcro and Nuestra Señora de los Dolores, and it is the ordinary worship with which the brotherhood nourishes, throughout the year, the life of faith that is later shown in the Good Friday procession.",
					"The Mass is open to all the faithful, whether or not they are members. Prayers are offered in it for the needs of the brotherhood and the parish.",
				],
			},
			{
				id: "hora-santa-joven",
				title: "The youth Holy Hour",
				paragraphs: [
					"Just before the monthly worship, the brotherhood's Youth Group prepares and leads the youth Holy Hour. The Holy Hour is one of the oldest forms of prayer before the Blessed Sacrament: an hour of adoration of Jesus Christ present in the Eucharist. It springs from the wish to keep the Lord company on the night of Gethsemane, when he asked his disciples to watch with him: \"Could you not watch with me one hour?\" (Mt 26:40).",
					"During the Holy Hour the Blessed Sacrament is exposed in the monstrance on the altar. Readings from the Word of God, meditation, hymns, intercessions and, above all, silence before the Lord alternate. At the end the priest gives Benediction and returns the Blessed Sacrament to the tabernacle.",
					"For the young it is a time of personal encounter with Christ and of shared prayer, and a way of living the Eucharistic dimension of the brotherhood as Sacramental Brotherhood of the Iglesia Mayor.",
				],
			},
			{
				id: "difuntos",
				title: "Deceased members",
				paragraphs: [
					"The brotherhood prays for its deceased members throughout the year: they are remembered at the brotherhood Mass every third Sunday, and the Masses of the Lenten triduum are also offered for them.",
					"Every November, the month in which the Church remembers the faithful departed with special devotion from the commemoration on the 2nd, the brotherhood celebrates a requiem Mass for all of them. And when a member dies, it celebrates a Mass for the repose of their soul.",
					"It is an expression of fellowship and of faith in the resurrection: whoever has lived united to Christ and his Mother in the brotherhood is entrusted to the mercy of God. A brotherhood of the Santo Entierro, which contemplates Christ in the tomb, knows that death is not the end.",
				],
			},
		],
		lxxvCorona: {
			title: "The Corona Dolorosa in the anniversary year",
			paragraphs: [
				"During the year of the 75th anniversary of the blessing of Nuestra Señora de los Dolores, the brotherhood encourages the praying of the Corona Dolorosa, together with the parish community, in the hour before the third-Sunday Mass.",
				"The Corona Dolorosa (Crown of Sorrows) is a Marian prayer that goes through the seven sorrows of the Virgin Mary in the life of Jesus: the prophecy of Simeon, the flight into Egypt, the loss of the Child in the Temple, the meeting with Jesus on the way to Calvary, the crucifixion and death, the taking down from the cross and the burial. It is the devotion proper to the Servants of Mary, who in the seventeenth century founded in Motril a congregation devoted to the Sorrows of the Virgin.",
				"On 30 May 2027 there will also be a public praying of the Corona Dolorosa around the parish church, with the image of the Virgin on the platform used for the Stabat Mater.",
			],
		},
		pending: {
			title: "Time and place",
		},
		agendaLink: "See the Agenda for each date.",
		groupLink: "About the Youth Group",
	},


	cuaresma: {
		title: "Lent and the Función Principal",
		meta: {
			title: `Lent and the Función Principal${suffix}`,
			description:
				"Lenten worship of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores in Motril: spiritual exercises and the Función Principal.",
			keywords: "Lent, Función Principal, Cristo Yacente, spiritual exercises, Motril",
		},
		eyebrow: "Triduum and besapiés",
		lead: "Lent is the time when members prepare for Holy Week.",
		sections: [
			{
				"title": "The Lenten triduum",
				"paragraphs": [
					"Every Lent, as its Statutes lay down, the brotherhood holds a triduum in honour of its titular images in the Iglesia Mayor de la Encarnación. For three days, from Friday to Sunday, Mass is celebrated for the glory and veneration of Christ in his Holy Sepulchre and of Nuestra Señora de los Dolores, and in memory of all the deceased brothers. The preaching is given by the brotherhood's spiritual director, the parish priest of the Encarnación.",
					"Mass on each day of the triduum is at 8 p.m. In 2026 the triduum was held from Friday 13 to Sunday 15 March, celebrated by the spiritual director and parish priest, José Ignacio Martínez.",
					"These days are also a preparation for Holy Week. In Lent the parish also holds spiritual exercises aimed especially at the brotherhoods, which many of the brothers attend."
				]
			},
			{
				"title": "The Way of the Cross of Christ",
				"paragraphs": [
					"On the Friday of the triduum, after Mass, Christ in his Holy Sepulchre is carried through the streets of Motril in a penitential Way of the Cross, while the faithful pray the fourteen stations of Jesus' way to Calvary.",
					"The members carry the Lord on their shoulders, lying on the shroud and under the canopy of respect, preceded by acolytes with processional candles and thurifers. The Way of the Cross has been held since the 75th anniversary of the making of the image (2023-2024), when the Lord was first carried through the streets of Motril in a Way of the Cross; the brotherhood has kept it every Lent since then. In 2026 the Way of the Cross went through the plaza de España, Puerta de Granada, San José Bajo, Señor de Junes, Ruiz, avenida de San Agustín, García Pizarro, plaza de Díaz Moreu, Catalanes, plaza de Canalejas, Comedias, plaza de la Trinidad and San Rafael, returning through the plaza de España to the Iglesia Mayor."
				]
			},
			{
				"title": "Poster and new members",
				"paragraphs": [
					"On the Saturday of the triduum, after Mass, the poster announcing that year's penitential procession is presented. The 2026 poster was a painting by María del Carmen Puentedura Bautista, based on a photograph by Natalia Ruiz Ruiz. It was presented by Santiago Rodríguez, the painter's grandson. It was also a historic year: for the first time every brotherhood in Motril published a poster for its procession. In 2025, by contrast, the poster was presented on 22 February at the Casa-Palacio Ruiz de Castro.",
					"On the Sunday, the last day of worship, the brothers' medals are blessed and the medal is placed on the new members, who thus join the brotherhood before its titular images. That same day the Youth Group holds its Holy Hour before the Blessed Sacrament."
				]
			},
			{
				"title": "The Función Principal and the besapiés",
				"paragraphs": [
					"The Función Principal is the brotherhood's most important solemn service. It is held on the Sunday of the Lenten triduum, after the days of preparation, with the brothers gathered before their titular images.",
					"After the Función Principal, Christ in his Holy Sepulchre is displayed for the solemn and devout besapiés. The faithful come forward to kiss the feet of the dead Lord: an old gesture of popular piety acknowledging that his self-giving on the cross has saved us and thanking him for his love."
				]
			}
		],
		pending: {
			title: "Dates and times",
			missing: "Sunday of the Función Principal, days of the spiritual exercises and each year's preacher.",
		},
		agendaLink: "The dates for each year are published in the Agenda.",
	},

	stabatMater: {
		title: "The Stabat Mater of the Friday of Sorrows",
		meta: {
			title: `Stabat Mater of the Friday of Sorrows${suffix}`,
			description:
				"The Stabat Mater of the Friday of Sorrows in Motril: its origin in Cardinal Belluga's foundations, its revival in 2004, how the act unfolds and the text of the sequence.",
			keywords: "Stabat Mater, Friday of Sorrows, Belluga, Motril, Iglesia Mayor, Nuestra Señora de los Dolores, concert",
		},
		eyebrow: "Belluga's heritage",
		lead: "A devotional and musical act that picks up, centuries later, Cardinal Belluga's wish to honour the sorrowful Mother with song.",
		origin: {
			title: "Origin: Cardinal Belluga's foundations",
			paragraphs: [
				"Cardinal Luis Antonio Belluga y Moncada (1662-1743), a native of Motril, left provisions in his pious foundations for worship in the chapel of Nuestra Señora de los Dolores in the Iglesia Mayor. Pope Benedict XIV confirmed them by a brief issued in Rome on 10 December 1741.",
				"According to that brief, the chapel was to celebrate the two annual feasts of this devotion, on the Friday of Passion Week and in September. It also founded the sung Stabat Mater every Friday of the year in the morning and every afternoon in Lent.",
				"That chapel, known as the Real Capilla de los Dolores (Royal Chapel of Sorrows), was destroyed in 1938 after the explosion of a powder magazine. The singing ceased and was forgotten.",
			],
		},
		recovery: {
			title: "The revival in 2004",
			paragraphs: [
				"In 2004 the Motril City Council revived the singing of the Stabat Mater in honour of Nuestra Señora de los Dolores, with the help and collaboration of the brotherhood. This is owed chiefly to Antonio Peralta Gámez, a researcher of the city's musical history, who studied the musical activity of the former Collegiate Church and rediscovered the cardinal's provision, confirmed by the brief of Benedict XIV given in Rome on 10 December 1741.",
				"The revival turned the old weekly obligation into an annual celebration. The Friday of Sorrows was chosen for its significance in the religious and brotherhood calendar.",
			],
		},
		act: {
			title: "How the act unfolds",
			paragraphs: [
				"After the Mass of the Friday of Sorrows, the members carry Nuestra Señora de los Dolores on a platform (andas) along the central nave of the Iglesia Mayor to the area near the high altar. There she presides over the musical performance. When it ends, the image returns to its place of worship.",
				"In recent years the event has grown musically. In 2026, for example, after the 8 p.m. Mass celebrated by the spiritual director, Giovanni Battista Pergolesi's \"Stabat Mater\" was performed at 9 p.m. by Odysée Spain, conducted by Alejandro Galindo, with the mezzo-soprano Susana Guerrero and the soprano María Jesús García. While the music played, the Virgin was carried along the nave to the high altar and, at the end, returned to the baptistery.",
				"In this way the music is not only an artistic expression. It is performed in the presence of the image that represents Mary's suffering, and takes on the character of prayer.",
			],
		},
		collaboration: {
			title: "Collaboration with the City Council",
			paragraphs: [
				"Since then the brotherhood and the Motril City Council, through its Culture Department, have worked together every year to organise it. This collaboration joins the brotherhood's devotion with the cultural heritage of the city: the chant founded by Cardinal Belluga is today one of the musical events of Lent in Motril.",
				"It has been held every Friday of Sorrows since then, one edition a year. In 2023, for example, the Schola Pueri Cantores of Granada Cathedral performed Dante Andreo's \"Crucifixus\" with the Orquesta de Cámara Mediterránea, and the soprano Solomía Antonyak and the countertenor Stephen Díaz sang Pergolesi's \"Stabat Mater\". The twenty-fifth edition will be held in 2028: twenty-five years of the revived chant.",
				"In March 2018 the brotherhood and the City Council organised a sacred music concert in the Iglesia Mayor, with works by Bach and Handel and Antonio Vivaldi’s Stabat Mater, performed by the Orquesta de Cámara Ciudad de Atarfe under José Antonio Guerrero with the soprano Estela Araceli Vicente. It took place before the titular images of the brotherhoods, already prepared for Holy Week.",
			],
		},
		text: {
			title: "The text of the Stabat Mater",
			paragraphs: [
				"The Stabat Mater is a medieval sequence, a chant about the Mother standing beside the cross. It takes its name from its first words in Latin, \"Stabat Mater dolorosa\". It is traditionally attributed to the Franciscan Jacopone da Todi, of the 13th century, although the authorship is not certain.",
				"The poem contemplates Mary beside the cross of her Son, as the Gospel of John presents her (Jn 19:25), and asks to share her sorrow and her faith. Over the centuries many composers have set it to music. The liturgy has associated it with the memorial of Our Lady of Sorrows.",
			],
		},

		lxxv: {
			title: "The 25th edition, in 2028",
			paragraphs: [
				"The 2028 edition will be exceptional, with a choir and musical accompaniment, as part of the 75th anniversary of the blessing of Nuestra Señora de los Dolores. It will be the twenty-fifth edition.",
			],
		},
	},

	dolores15: {
		title: "Feast of the Glorious Sorrows of the Virgin Mary",
		meta: {
			title: `Feast of the Glorious Sorrows, 15 September${suffix}`,
			description:
				"Solemn worship and kissing of the hands of Nuestra Señora de los Dolores on 15 September, the feast of the Glorious Sorrows of the Virgin Mary, in the Iglesia Mayor of Motril.",
			keywords: "15 September, Glorious Sorrows, Our Lady of Sorrows, besamanos, solemn Mass, Motril, brotherhood",
		},
		eyebrow: "15 September",
		lead: "Every 15 September the brotherhood celebrates the feast of the Glorious Sorrows of the Virgin Mary, the main feast of its Marian titular image.",
		sections: [
			{
				"title": "Feast of the Glorious Sorrows of Our Lady",
				"paragraphs": [
					"The feast of the Glorious Sorrows of Our Lady (or of Our Lady of Sorrows) is celebrated every 15 September, the day after the Exaltation of the Holy Cross. It commemorates Mary's suffering united to that of Jesus, seen in the hope of the Resurrection.",
					"The brotherhood keeps this day as the great feast of its Marian titular and honours her with solemn worship in the Iglesia Mayor de la Encarnación. The feast has old roots in Motril: Cardinal Belluga's foundations already provided for two yearly feasts of this title in the chapel of the Sorrows, one of them in September."
				]
			},
			{
				"title": "Origin and meaning",
				"paragraphs": [
					"The seven sorrows. The feast recalls key moments in the life and Passion of Jesus: the prophecy of Simeon, the flight into Egypt, the loss of Jesus in the Temple, the meeting on the way to Calvary, the crucifixion and death, the taking down from the cross and the burial.",
					"Historical tradition. The Order of the Servants of Mary, the Servites, promoted its commemoration from the thirteenth century. Pope Pius VII extended the feast to the whole Church in 1814, and in 1913 Saint Pius X fixed it on 15 September.",
					"Difference from the Friday of Sorrows. 15 September is the liturgical memorial of Our Lady of Sorrows in the current calendar, while the Friday of Sorrows, the Friday before Palm Sunday, keeps a strong popular devotion linked to Holy Week. In Motril the brotherhood celebrates it with the Stabat Mater."
				]
			},
			{
				"title": "Worship and the besamanos",
				"paragraphs": [
					"On that day the Virgin is presented on an altar of worship, dressed for the occasion and wearing her processional crown. After the solemn Mass, Nuestra Señora de los Dolores remains on display for the devout besamanos: the faithful come to kiss her hands and entrust their intentions to her.",
					"The feast is also an occasion in the life of the brotherhood: some of its governing boards have taken their oath of office on this day."
				]
			}
		],

		pending: {
			title: "Times",
			missing: "time of the solemn Mass.",
		},
		agendaLink: "The times for each year are published in the Agenda.",
	},

	corpus: {
		title: "Corpus Christi",
		meta: {
			title: `Corpus Christi and the Sacramental Brotherhood${suffix}`,
			description:
				"The Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores at the Corpus Christi of Motril, as Sacramental Brotherhood of the Iglesia Mayor.",
			keywords: "Corpus Christi, Sacramental Brotherhood, Blessed Sacrament, Motril, Iglesia Mayor, procession",
		},
		eyebrow: "Sacramental brotherhood",
		lead: "The brotherhood accompanies the Blessed Sacrament on the solemnity of Corpus Christi, as the Sacramental Brotherhood of the Iglesia Mayor.",
		sections: [
			{
				"title": "A sacramental brotherhood",
				"paragraphs": [
					"Since 2007 the brotherhood has been the Sacramental Brotherhood of the Iglesia Mayor de Nuestra Señora de la Encarnación. In this it continues the tradition of the Esclavitud del Santísimo Sacramento, the oldest confraternity in Motril, established in that church in December 1534.",
					"The life of the brotherhood, centred on the Santo Sepulcro and the Sorrows of the Virgin, thus also has a Eucharistic dimension."
				]
			},
			{
				"title": "Corpus Christi in Motril",
				"paragraphs": [
					"Corpus Christi is the solemnity on which the Church publicly adores Jesus Christ present in the Eucharist. In Motril the churches close their doors to celebrate a single Mass in the Iglesia Mayor de la Encarnación, attended by the City Council and all the city's brotherhoods: sacramental, penitential and Marian.",
					"After Mass the procession of the monstrance goes out, led by the parish cross and followed by the brotherhoods with their banners. The faithful line the way as the Blessed Sacrament passes, and brotherhoods and individuals set up altars along the route. The brotherhood helps the parish to organise the procession and on various occasions has set up its own altar, such as that of 2026, presided over by images of the Child Jesus and the Virgin and with a painting of the triumph of the Eucharist. The monstrance's float usually carries the silver candlesticks of the Royal Chapel of the Dolores, which survived the explosion of 1938."
				]
			},
			{
				"title": "The procession of the Ears of Wheat",
				"paragraphs": [
					"The procession of the Ears of Wheat is held on the Sunday after Corpus Christi, within the octave of Corpus, which in Motril is also called \"Corpus chico\". It is organised by the Motril section of the Nocturnal Adoration, founded in 1912, which has given this feast special prominence ever since.",
					"On Saturday night the adorers keep watch before the Blessed Sacrament in the Iglesia Mayor de la Encarnación in turns, with the opening prayer, the presentation of the adorers, Vespers and readings. At dawn, around 6.30 a.m., Lauds are prayed and ears of wheat are handed out to the faithful.",
					"At 7 a.m. the Blessed Sacrament leaves the Iglesia Mayor. The banner of the Nocturnal Adoration and the brotherhood's \"bacalá\", which represents its character as a Sacramental Brotherhood, open the procession. Then come the faithful in two lines, with candles and ears of wheat in their hands, the president of the Nocturnal Adoration, who leads the prayers and hymns, and the thurifer. The parish priest, wearing a cope, carries the small monstrance under a canopy.",
					"The procession climbs to the upper districts of the town, stopping for prayer and blessing at the churches and brotherhood houses along the way and at the altars set up by local residents. The central moment comes on the steps of the chapel of Nuestra Señora de las Angustias, where, from the highest point of Motril, the priest blesses the fields, the fruits of the land and sea and the whole town with the Blessed Sacrament.",
					"In 2026 the procession set out at dawn on Sunday 14 June. It stopped at the church of the Visitation, at the brotherhood house of Nuestro Padre Jesús del Gran Poder, at the chapel of the Angustias, where the fields were blessed at 7.45 a.m., at the brotherhood house of Nuestro Padre Jesús del Perdón and at the church of El Carmen. Shortly after 8.30 a.m. it returned through the north door to the Iglesia Mayor, where Mass was celebrated at 9 a.m."
				]
			},
			{
				"title": "Procession inside the church with the young",
				"paragraphs": [
					"On 21 June 2026 the brotherhood's young members held a procession with the Blessed Sacrament inside the Iglesia Mayor: a Eucharistic procession through the church, in the manner of the old Minerva processions with which sacramental brotherhoods honoured the Blessed Sacrament around Corpus Christi.",
					"After adoration before the Blessed Sacrament exposed on the high altar, the Lord was carried through the aisles accompanied by the young, who thus lived closely the Eucharistic dimension of the brotherhood as Sacramental Brotherhood of the Iglesia Mayor."
				]
			}
		],
		pending: {
			title: "Dates and times",
			missing: "day and time of the procession and how members take part (acolytes, insignia, candles).",
		},
		agendaLink: "The dates for each year are published in the Agenda.",
	},





	common: {
		back: "Back to the calendar of worship",
		agendaButton: "See the Agenda",
	},
};

export default translations;

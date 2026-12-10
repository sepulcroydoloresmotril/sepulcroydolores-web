import type es from "../es/titulares";

const suffix = " | Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores, Motril";

const translations: typeof es = {
	index: {
		title: "Sacred images",
		eyebrow: "Venerated images",
		lead: "The Blessed Sacrament, the Santo Sepulcro, Nuestra Señora de los Dolores and María Santísima de la Caridad.",
		meta: {
			title: `Sacred images${suffix}`,
			description: "The titular devotions of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores of Motril: the Blessed Sacrament, the Santo Sepulcro (Cristo Yacente by Domingo Sánchez Mesa), Nuestra Señora de los Dolores by Antonio Illanes and María Santísima de la Caridad.",
			keywords: "sacred images, Cristo Yacente, Our Lady of Sorrows, Blessed Sacrament, María Santísima de la Caridad, brotherhood, Motril",
		},
		intro: {
			title: "Our titular images",
			paragraphs: [
				"The brotherhood venerates Nuestro Señor Jesucristo Yacente en su Santa Sepultura (Our Lord Jesus Christ Lying in His Holy Tomb) and Nuestra Señora de los Dolores (Our Lady of Sorrows), who process together every Good Friday in the Santo Entierro, the official procession of Motril.",
				"As the Sacramental Brotherhood of the Iglesia Mayor de la Encarnación, the brotherhood also worships the Blessed Sacrament. And the Youth Group has its own titular image, María Santísima de la Caridad.",
			],
		},
		cards: {
			sacramento: { title: "Blessed Sacrament", summary: "Sacramental Brotherhood of the Iglesia Mayor since 2007, heir to the Esclavitud del Santísimo Sacramento of 1534." },
			yacente: { title: "Nuestro Señor Jesucristo Yacente en su Santa Sepultura", summary: "Carved by Domingo Sánchez Mesa and blessed on 21 March 1948." },
			dolores: { title: "Nuestra Señora de los Dolores", summary: "Image by Antonio Illanes, blessed on 1 April 1952." },
			caridad: { title: "María Santísima de la Caridad", summary: "Titular image of the Youth Group, by Israel Cornejo Sánchez (2024)." },
		},
	},

	sacramento: {
		title: "Blessed Sacrament",
		eyebrow: "Eucharist",
		lead: "The brotherhood is the Sacramental Brotherhood of the Iglesia Mayor de la Encarnación and heir to the Esclavitud del Santísimo Sacramento, the oldest confraternity in Motril.",
		meta: {
			title: `Blessed Sacrament${suffix}`,
			description: "The Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores, Sacramental Brotherhood of the Iglesia Mayor of Motril since 2007 and heir to the Esclavitud del Santísimo Sacramento of 1534.",
			keywords: "Blessed Sacrament, Sacramental Brotherhood, Esclavitud del Santísimo Sacramento, 1534, Corpus Christi, procession of the Ears of Wheat, Iglesia Mayor de la Encarnación, Motril",
		},
		facts: {
			title: "Key facts",
			items: [
				{ term: "Title", value: "Sacramental Brotherhood of the Iglesia Mayor de la Encarnación" },
				{ term: "Since", value: "2007" },
				{ term: "Heritage", value: "Esclavitud del Santísimo Sacramento (December 1534)" },
				{ term: "Seat", value: "Iglesia Mayor de Nuestra Señora de la Encarnación, Motril" },
				{ term: "Worship", value: "Corpus Christi and the procession of the Ears of Wheat", href: "/cultos/corpus-christi" },
			],
		},
		sections: [
			{
				id: "historia",
				title: "History",
				paragraphs: [
					"Devotion to Christ in the Blessed Sacrament is the oldest organised devotion in Motril. According to the surviving records, the first confraternity founded in the town was the Esclavitud del Santísimo Sacramento (Slavery of the Blessed Sacrament), established in the Iglesia Mayor de la Encarnación in December 1534.",
					"The Esclavitud was devoted to the Eucharistic worship of the parish: the care of the Blessed Sacrament, its escort in processions and the solemnity of Corpus Christi. Every year it also held a religious service on the feast of Saint Sebastian, 20 January, which tradition regarded as a votive offering for the saint's protection against the plague epidemics the town suffered in the sixteenth century.",
					"In 1721 the confraternity renewed its constitutions, which were approved by the Archbishop of Granada, Francisco Perea y Porras. Motril was not an isolated case: confraternities of the Blessed Sacrament arose all along the coast of Granada in those centuries, such as those of Guájar Faragüit (1567), Lobres (1607), Gualchos and Itrabo (1673), Albuñol (1740) and Almuñécar (1765).",
					"The Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores is heir to this tradition. For years it has worked with the parish on Corpus Christi, and in 2007 it took the title of Sacramental Brotherhood of the Iglesia Mayor, taking over the functions of the parish's former confraternity of the Blessed Sacrament.",
				],
			},
			{
				id: "eucaristia",
				title: "The Eucharist at the heart of the brotherhood",
				paragraphs: [
					"The Catholic Church believes that in the Eucharist Jesus Christ is truly, really and substantially present, with his body, blood, soul and divinity, under the consecrated species of bread and wine. That is why the faithful adore him in the celebration of Mass and outside it: in the tabernacle, in the exposition of the Blessed Sacrament and in Eucharistic processions.",
					"The sacramental dimension unites the brotherhood's two great devotions. The Christ it contemplates dead in his Holy Tomb is the same Christ who lives risen and remains among us in the Sacrament of the altar. Beside him, the brotherhood honours his sorrowful Mother.",
				],
			},
			{
				id: "signos",
				title: "Sacramental signs of the brotherhood",
				paragraphs: [
					"The brotherhood's sacramental character can be seen in its processions. The \"bacalá\", embroidered in gold with the brotherhood's coat of arms at the bottom, is the insignia that identifies it as a sacramental brotherhood. It is carried in the Good Friday procession and accompanies the procession of the Ears of Wheat.",
					"At Corpus Christi the brotherhood accompanies the Blessed Sacrament in the procession every year and also builds its own altar along the route of the procession.",
				],
			},
			{
				id: "cultos",
				title: "Worship",
				paragraphs: [
					"Corpus Christi is the solemnity on which the Church publicly adores Jesus Christ present in the Eucharist. In Motril it is celebrated with a single Mass in the Iglesia Mayor, attended by all the city's brotherhoods, and with the procession of the monstrance through the streets of the centre. The brotherhood takes part as a body and helps the parish to organise it.",
					"A week later, at dawn, the procession of the Ears of Wheat (procesión de las Espigas) goes through the upper districts of the town to bless the fields and the fruits of the earth. The Nocturnal Adoration goes out with its banner, the priest carries the small monstrance and the faithful light the way with candles. The brotherhood's \"bacalá\" accompanies the procession.",
				],
				figures: ["corpusEntrada", "altarCorpus2026Noche"],
				links: [{ label: "Corpus Christi", href: "/cultos/corpus-christi" }],
			},			{
				id: "imagenes-antiguas",
				title: "Historical images",
				paragraphs: [],
				images: ["corpus1985"],
			},

		],
	},

	cristoYacente: {
		title: "Nuestro Señor Jesucristo Yacente en su Santa Sepultura",
		eyebrow: "Sánchez Mesa, 1948",
		lead: "Carved by the Granada sculptor Domingo Sánchez Mesa and blessed on 21 March 1948. With it, the Santo Entierro returned to the streets after the Civil War.",
		meta: {
			title: `Santo Sepulcro (Cristo Yacente)${suffix}`,
			description: "Nuestro Señor Jesucristo Yacente en su Santa Sepultura, by Domingo Sánchez Mesa (1948): history, description of the image, the 2008-2009 restoration and worship.",
			keywords: "Cristo Yacente, Recumbent Christ, Domingo Sánchez Mesa, Santo Sepulcro, Santo Entierro, restoration 2009, Motril",
		},
		facts: {
			title: "Key facts",
			items: [
				{ term: "Sculptor", value: "Domingo Sánchez Mesa (Churriana de la Vega, 1903 – Granada, 1989)" },
				{ term: "Commission", value: "16 September 1947" },
				{ term: "Blessing", value: "21 March 1948" },
				{ term: "First procession", value: "Good Friday, 26 March 1948" },
				{ term: "Material", value: "Carved and polychromed pine; glass eyes" },
				{ term: "Size", value: "1.62 m" },
				{ term: "Restoration", value: "2008-2009, by José Joaquín Fijo León and Almudena Fernández García" },
				{ term: "Float", value: "Urn of the Santo Sepulcro", href: "/patrimonio/artistico/paso-santo-sepulcro" },
			],
		},
		sections: [
			{
				id: "historia",
				title: "History",
				paragraphs: [
					"The Civil War left the brotherhood without images, altarpieces or chapels. On 30 June 1947 a group of former founders, joined by many young members, reorganised the brotherhood, and its first task was to obtain a new image of the dead Christ in order to restore the Santo Entierro.",
					"Through the parish priest of the Iglesia Mayor, the commission went to the Granada sculptor Domingo Sánchez Mesa. The terms were agreed on 16 September 1947: the price was 7,000 pesetas, with an advance of 2,000, and the sculptor undertook to deliver the finished image on 15 March 1948.",
					"The Christ was solemnly blessed by Salvador Huertas Baena on 21 March 1948. Five days later, on Good Friday, 26 March, it was carried through the streets of Motril for the first time, in a gilded urn and covered with a tulle shroud. It was the brotherhood's only titular image in that first post-war procession, and with it the penitential processions returned to the city.",
					"Since 1982 the Christ has been venerated inside its urn in a chapel of the Iglesia Mayor de la Encarnación, which was blessed after its renovation in June 2005 with a marble altarpiece.",
				],
				images: ["primeraSalidaYacente1948"],
			},
			{
				id: "imagen",
				title: "The image",
				paragraphs: [
					"Sánchez Mesa carved a life-size, fully sculpted figure, 1.62 metres long, in pine, and delivered it fully polychromed. It represents the body of the dead Christ, taken down from the cross and laid in the tomb, as the Gospels relate.",
					"The head leans slightly to the right. The glass eyes and the mouth are half open, showing the serene stillness of death. The sculptor avoided drama and sought a balance between anatomical truth, stillness and beauty, in the tradition of the great masters of the Granada school, José de Mora and Pedro de Mena, whom he studied closely.",
					"The image was designed to be seen inside an urn, lying flat and from very close. The shroud is made of glued burlap, as the X-ray study of 2009 revealed. Today the silver repoussé urn allows the Lord to be seen from every angle during the procession.",
				],
				gallery: ["yacenteEstudio2", "yacenteEstudio3", "yacenteEstudio4"],
			},
			{
				id: "restauracion",
				title: "The 2008-2009 restoration",
				paragraphs: [
					"Between November 2008 and March 2009 the image was restored in Seville by José Joaquín Fijo León and Almudena Fernández García, in premises of the parish of Santa María Magdalena. Its general condition was good: the urn had protected it from dust, handling and sudden changes in humidity and temperature, and the damage was mainly due to the natural ageing of the materials.",
					"The carving was first disinfested. For two months it was kept in an airtight bag in which the oxygen was replaced with nitrogen, until any wood-boring insects had been eliminated. It was then examined by X-ray, which showed that Sánchez Mesa had secured the joints with small nails.",
					"The restorers consolidated the lifting paint with glue, tissue paper and a heated spatula, and cleaned the surface while respecting the original patina, an essential part of the colour the sculptor intended. Most of the dirt was on the arms, from the handling of the image.",
					"The crack in the joint of the right shoulder was repaired, small fissures in the hair were sealed and the losses of colour were reintegrated. The fixing bolt in the back, which was wearing away the wood, was also replaced with a stainless-steel system. On 21 March 2009 the restored Christ was shown to the public in the chapel of the Hermandad de la Quinta Angustia, in the Magdalena church in Seville, before returning to Motril.",
				],
				gallery: ["yacenteRestauracion01", "yacenteRestauracion02", "yacenteRestauracion03", "yacenteRestauracion05", "yacenteRestauracion07", "yacenteRestaurado2009", "yacenteRx1", "yacenteRx2", "yacenteRx3"],
			},
			{
				id: "autor",
				title: "The sculptor: Domingo Sánchez Mesa",
				paragraphs: [
					"Domingo Sánchez Mesa was born in Churriana de la Vega (Granada) on 1 February 1903, into a modest and devout family. As a boy he modelled figures with clay from the irrigation channel and reproduced at home the altars of the village church. At fourteen he became an apprentice in the workshop of the image-maker Eduardo Espinosa in Granada, and he completed his training at the School of Arts and Crafts.",
					"He studied devotedly the work of the great masters of Granada and Andalusia: the Mora family, Pedro de Mena, Alonso Cano, Siloé and Ruiz del Peral. From them he learned not only the forms of drapery and anatomy but also polychromy. He carved directly into the block of wood and made sure that each image was both a work of art and an object of devotion.",
					"His connection with Motril began in 1934, when several important commissions led him to move to the town with his family. Here he designed and built the bandstand on the promenade, with large reliefs of composers and allegorical figures, and carved his first life-size Crucifix, for the Dominican nuns, as well as other images for the parish of the Divina Pastora. Almost all of them were lost in 1936.",
					"After the war he set up his studio in Granada, first on the Carrera del Darro and then on calle Ánimas, until in 1952 he moved to calle Buensuceso. Motril remained one of his main destinations: besides the Cristo Yacente, his workshop produced for the town the Cristo del Gran Poder (1943), the Cristo de la Buena Muerte (1954) and the Cristo del Perdón (1957), among other images, as well as the altarpiece of the chapel of the Blessed Sacrament in the Iglesia Mayor de la Encarnación.",
					"He also worked for Granada, where he carved the Cristo de la Expiración of the Escolapios and the group of the Agony in the Garden, and for Almuñécar, Jaén, Málaga, Vélez-Málaga, Córdoba and many other places in Andalusia. He died in Granada on 2 June 1989. In 2006 Granada City Council posthumously awarded him its Gold Medal of Merit.",
				],
				images: ["retratoSanchezMesa"],
			},
			{
				id: "cultos",
				title: "Worship",
				paragraphs: [
					"The Santo Sepulcro is venerated all year round in its chapel in the Iglesia Mayor de la Encarnación. Before it and before Nuestra Señora de los Dolores the brotherhood Mass is celebrated on the third Sunday of every month, and in Lent the brotherhood holds its days of devotion and its Función Principal.",
					"On Good Friday it is carried in its urn in the Santo Entierro, the official procession of Motril, accompanied by the robed brothers, the City Council and the people of the city.",
				],
				links: [
					{ label: "Worship of the brotherhood", href: "/cultos" },
					{ label: "The Santo Entierro", href: "/santo-entierro" },
				],
			},
		],
	},

	virgenDolores: {
		title: "Nuestra Señora de los Dolores",
		eyebrow: "Antonio Illanes, 1951",
		lead: "Image by the Seville sculptor Antonio Illanes Rodríguez, blessed on 1 April 1952. Since then she has accompanied her Son every Good Friday.",
		meta: {
			title: `Nuestra Señora de los Dolores${suffix}`,
			description: "Nuestra Señora de los Dolores (Our Lady of Sorrows), by Antonio Illanes Rodríguez (1951), blessed on 1 April 1952: history, description of the image, her vestments and jewels, and worship.",
			keywords: "Our Lady of Sorrows, Nuestra Señora de los Dolores, Antonio Illanes, Dolorosa, Motril, Santo Entierro, Cardinal Belluga coat of arms",
		},
		facts: {
			title: "Key facts",
			items: [
				{ term: "Sculptor", value: "Antonio Illanes Rodríguez (Umbrete, 1901 – Seville, 1976)" },
				{ term: "Made", value: "1951" },
				{ term: "Blessing", value: "1 April 1952" },
				{ term: "First procession", value: "Good Friday, 11 April 1952" },
				{ term: "Type", value: "Dressed image, with her hands clasped" },
				{ term: "Float", value: "Silver repoussé canopied float by Hijos de Juan Fernández", href: "/patrimonio/artistico/paso-virgen-de-los-dolores" },
				{ term: "Feast day", value: "15 September", href: "/cultos/dolores-15-septiembre" },
			],
		},
		sections: [
			{
				id: "historia",
				title: "History",
				paragraphs: [
					"Before the war the brotherhood venerated a sorrowful Virgin at an altar in the Gospel-side nave of the Iglesia Mayor. She disappeared in 1936, like almost all the religious heritage of Motril. Restoring the devotion to Our Lady of Sorrows, so closely bound to the history of the Iglesia Mayor since the time of Cardinal Belluga, became one of the brothers' great hopes.",
					"In 1951 a group of devotees gave the brotherhood a new image, commissioned from the Seville sculptor Antonio Illanes Rodríguez. She was blessed on 1 April 1952, on the eve of the brotherhood's Lenten triduum, at an altar beside the Christ in his Holy Tomb, and was displayed for the veneration of the whole town.",
					"On Good Friday, 11 April 1952, she was carried in procession for the first time, under a canopy. She went out on the float of the earlier Dolorosa, which had escaped the flames because it was stored in a brother's warehouse, and wearing the embroidered garments of the lost image, which her former dresser had kept at home. She was the first Marian image under a canopy to join Holy Week in Motril after the war.",
				],
				images: ["altarBendicionDolorosa1952", "primeraSalidaDolorosa1952"],
			},
			{
				id: "imagen",
				title: "The image",
				paragraphs: [
					"She is a dressed image of the twentieth-century Seville school. Her face, with regular features, expresses a restrained, inward sorrow rather than a demonstrative one, in keeping with the sober character of the Santo Entierro. True to her original design, her hands are clasped, a gesture that heightens the Mother's grief, and in them she holds her Son's crown of thorns.",
					"A dagger pierces her breast. It recalls the prophecy of the old man Simeon when Jesus was presented in the Temple: \"and a sword will pierce through your own soul also\" (Lk 2:35). Of the seven sorrows of the Virgin, the death and burial of her Son is the one the brotherhood contemplates on Good Friday. She wears the crown of a Queen.",
				],
				gallery: ["doloresEstudio2", "doloresEstudio3", "doloresEstudio4"],
			},
			{
				id: "ajuar",
				title: "Vestments and jewels",
				paragraphs: [
					"Her dresser, Abraham Ortega Moreno, dresses her for the procession in a skirt embroidered in gold, with floral motifs, cherubs and the crown of the Redeemer.",
					"Among her jewels is the coat of arms of Cardinal Belluga, in gilded sterling silver, by the Seville silversmith Joaquín Ossorio Martínez, offered to her in 2012 for the 350th anniversary of the cardinal's birth. Through it the present image keeps alive the memory of the great devotee of the Sorrows in Motril. She also wears a silver medallion with the seven daggers piercing the Virgin's heart, made in the Moreno Romera workshops; the military sash given to her in 2023 by Brigadier General Juan Carlos Medina Fernández, honorary brother of the brotherhood; and the Gold Medal of Motril, which the City Council awarded to the brotherhood in 2019.",
				],
				images: ["doloresSalida"],
				links: [{ label: "Cardinal Belluga and the Royal Chapel of the Dolores", href: "/cofradia/historia/cardenal-belluga" }],
			},
			{
				id: "autor",
				title: "The sculptor: Antonio Illanes Rodríguez",
				paragraphs: [
					"Antonio Illanes Rodríguez was born in Umbrete (Seville) on 9 October 1901. He trained at the School of Arts and Crafts in Seville under the sculptor Francisco Marco, whom he always regarded as his master, and completed his training with a scholarship in Paris. In 1929 King Alfonso XIII awarded him the Civil Order for his work for the Ibero-American Exposition in Seville.",
					"His best-known work is the religious imagery he made for Holy Week brotherhoods, above all after the war, when so many images had to be replaced. In Seville he carved the Cristo de las Aguas, which won first prize at the 1942 Exhibition of Sacred Art in Madrid, Nuestro Padre Jesús de la Victoria and Nuestra Señora de la Paz for the Hermandad de la Paz, Nuestro Padre Jesús de las Penas for San Roque and the Virgen de las Tristezas for the Vera-Cruz. He also worked for Morón de la Frontera, Dos Hermanas, Andújar, Ciudad Real and many other towns.",
					"He was also a sculptor of secular subjects in bronze, stone and wood, a member of the Royal Academy of Fine Arts of Santa Isabel de Hungría and the author of several books of memoirs, such as Del viejo estudio and Del nuevo estudio. He died in Seville on 2 May 1976.",
				],
				images: ["illanesTrabajando1930"],
			},
			{
				id: "cultos",
				title: "Worship",
				paragraphs: [
					"On 15 September, the feast of the Glorious Sorrows of the Virgin Mary, the brotherhood celebrates the feast of its titular image with solemn worship in the Iglesia Mayor.",
					"Every Friday of Sorrows she presides over the singing of the Stabat Mater, heir to the devotions Cardinal Belluga founded in the old Chapel of the Dolores. On Good Friday she is carried under her canopy in the Santo Entierro, behind the float of the Santo Sepulcro.",
				],
				links: [
					{ label: "Feast of 15 September", href: "/cultos/dolores-15-septiembre" },
					{ label: "Stabat Mater of the Friday of Sorrows", href: "/cultos/stabat-mater" },
				],
			},
			{
				id: "lxxv",
				title: "75th anniversary",
				lxxv: true,
				paragraphs: [
					"Between April 2027 and April 2028 the brotherhood commemorates the seventy-fifth anniversary of the blessing of Nuestra Señora de los Dolores with a programme of worship, formation and charity.",
				],
				links: [{ label: "75th anniversary of Nuestra Señora de los Dolores", href: "/lxxv-aniversario" }],
			},
			{
				id: "memoria",
				title: "The earlier image",
				paragraphs: [
					"Between 1931 and 1936 the brotherhood carried Nuestra Señora de la Soledad on Good Friday as its Sorrowful Virgin. She was venerated in her chapel in the Iglesia Mayor, since Belluga's chapel of the Sorrows then held a painting rather than a carved image. The Soledad was lost at the start of the war. The image by Illanes took up that devotion and continues it to this day.",
				],
				images: ["dolorosaAntiguaAltar1930"],
			},
		],
	},

	caridad: {
		title: "María Santísima de la Caridad",
		eyebrow: "Youth Group",
		lead: "Titular image of the brotherhood's Youth Group, by the Vélez-Málaga sculptor Israel Cornejo Sánchez.",
		meta: {
			title: `María Santísima de la Caridad${suffix}`,
			description: "María Santísima de la Caridad, titular image of the Youth Group of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores of Motril, by Israel Cornejo Sánchez (2024).",
			keywords: "María Santísima de la Caridad, Israel Cornejo, Youth Group, procession, Motril, brotherhood",
		},
		facts: {
			title: "Key facts",
			items: [
				{ term: "Sculptor", value: "Israel Cornejo Sánchez, sculptor from Vélez-Málaga" },
				{ term: "Delivered", value: "March 2024" },
				{ term: "Origin", value: "Gift of a brother of the brotherhood" },
				{ term: "Titular of", value: "The brotherhood's Youth Group", href: "/cofradia/grupo-joven" },
				{ term: "Procession", value: "A Saturday in Lent, with the Youth Group, since 2024" },
			],
		},
		sections: [
			{
				id: "jovenes",
				title: "The young people's titular image",
				paragraphs: [
					"María Santísima de la Caridad is the titular image of the Youth Group. Around her the brotherhood's young people pray, are formed in the faith and learn to live as brothers and sisters. Her title links the Virgin with charity, one of the aims of the brotherhood, and reminds young people that devotion to Mary becomes real in serving others.",
					"Her title also recalls the Hermandad de Caridad del Santo Sepulcro, founded in Motril in 1816, which worshipped Christ in his Holy Sepulchre and helped the poor: one of the confraternities whose devotion and tradition the brotherhood carries on.",
					"In the words of the Hermano Mayor, David Correa Galeote, the image \"seeks to bring the youngest closer to the world of the brotherhoods\" as the brotherhood understands it.",
				],
				figures: ["caridadAltar", "caridadPerfil"],
				links: [{ label: "The Youth Group", href: "/cofradia/grupo-joven" }],
			},
			{
				id: "historia",
				title: "History",
				paragraphs: [
					"The image reached the brotherhood in the first days of March 2024, thanks to the gift of one of its brothers. That same year the brotherhood decided to take her out in procession with the Youth Group in the days before Holy Week: a penitential procession \"in miniature\", in which children and young people learn what a penitential procession means and represents in the street.",
					"The success of that first procession led to its being repeated. In 2025 the procession left the Iglesia Mayor on Saturday 5 April, accompanied by the youth groups of other Motril brotherhoods with their banners. The Virgin, carried on the shoulders of a team of young brothers, was received by the mayor at the door of the City Hall, where the foreman offered her a \"levantá\" (a ceremonial lifting of the float). In front of the acolytes, the youngest children played wooden clappers, the traditional Lenten instrument.",
					"For that procession she was dressed by the brother Abraham Ortega, with a skirt lent by Carlos Gustavo Fernández Páramo and an embroidered mantle given by several brothers. In 2026 she went out again on Saturday 21 March.",
				],
				images: ["caridadProcesion2026"],
			},
			{
				id: "autor",
				title: "The sculptor: Israel Cornejo Sánchez",
				paragraphs: [
					"Israel Cornejo Sánchez was born in Vélez-Málaga in 1979. He trained in wood carving and gilding at the San Telmo School of Art in Málaga and studied at the University of Málaga. His first work was an image of the Virgin for Cieza, in 2000, and his first commission in his home town was for the Vigías brotherhood of Vélez-Málaga.",
					"Since then his work has reached many brotherhoods in Andalusia and other regions. In Málaga he has made, among others, the group of the Santo Traslado (2011) and María Santísima de la Candelaria; in Granada, Nuestra Señora de los Remedios for the Hermandad de los Estudiantes (2005); and in Caravaca de la Cruz, the Virgen de la Piedad (2012). María Santísima de la Caridad, delivered to the brotherhood in March 2024, is his work for the Youth Group of the Santo Sepulcro.",
				],
				figures: ["caridadRostro", "caridadBusto"],
			},

		],
	},
};

export default translations;

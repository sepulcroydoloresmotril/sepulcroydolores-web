import type es from "../es/cofradia";

const suffix = " | Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores de Motril";

const translations: typeof es = {
	index: {
		title: "The Brotherhood",
		meta: {
			title: `The Brotherhood${suffix}`,
			description:
				"What the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores of Motril is: its seat, its patron images, Good Friday, its sacramental role, governance, aims, honours and how to join.",
			keywords: "brotherhood, Holy Sepulchre, Our Lady of Sorrows, Motril, Iglesia Mayor de la Encarnación, Santo Entierro, sacramental brotherhood",
		},
		eyebrow: "The institution",
		lead: "A brotherhood of Motril devoted to the Santo Sepulcro (Holy Sepulchre) and Nuestra Señora de los Dolores (Our Lady of Sorrows), which walks in the Good Friday Santo Entierro (Holy Burial procession).",
		about: {
			title: "Who we are",
			paragraphs: [
				"The Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores of Motril (Granada) has its canonical seat in the Iglesia Mayor de Nuestra Señora de la Encarnación. Its patron images are the Santo Sepulcro, a Cristo Yacente (Recumbent Christ) by Domingo Sánchez Mesa (1948), and Nuestra Señora de los Dolores, by Antonio Illanes (1951).",
				"On Good Friday it takes part in the Santo Entierro, regarded as the city's official procession. Since 2007 it has also been the Sacramental Brotherhood of the Iglesia Mayor, and it works with the parish at Corpus Christi.",
				"The present brotherhood was formed in 1931 and canonically erected in 1935. It carries on the devotion and tradition of the confraternities that existed before it in Motril:",
				"The Esclavitud del Santísimo Sacramento, established in the Iglesia Mayor in 1534 to worship Jesus in the Blessed Sacrament. Its work continues today in the Sacramental Brotherhood.",
				"The Santo Entierro organised by the civil and ecclesiastical chapters, documented in 1650, which left the Iglesia Mayor on the afternoon of Good Friday.",
				"The Servite congregation founded around 1670 by Archbishop Diego Escolano, which spread devotion to the Seven Sorrows of the Virgin in Motril.",
				"The Cofradía de los Siete Dolores, founded in 1740 in Cardinal Belluga's chapel of the Sorrows, to which the Stabat Mater of the Friday of Sorrows is owed.",
				"The Hermandad de Caridad del Santo Sepulcro of 1816, which worshipped Christ in his Holy Sepulchre and helped the poor.",
				"And the Judea, the popular enactments of the Passion that brought Holy Week in Motril to life in the nineteenth century.",
			],
		},
		pagesTitle: "In this section",
		cards: {
			historia: "From the devotional heritage of the 16th to 19th centuries to the brotherhood of today.",
			sede: "The Iglesia Mayor de la Encarnación, the chapel of the Santo Sepulcro and the lost chapel of the Dolores.",
			junta: "The offices and committees that govern the brotherhood.",
			hermanosMayores: "A list of those who have led the brotherhood.",
			fines: "The nine aims of the brotherhood, according to its Statutes.",
			titulos: "The archbishop, the king, the City Council and the other Honorary Brothers.",
			heraldica: "Coat of arms, medal and banner.",
			grupoJoven: "The brotherhood's young members and their Holy Hour.",
			hazte: "Requirements, application and data protection.",
		},
	},

	sede: {
		title: "Canonical seat: Iglesia Mayor de Nuestra Señora de la Encarnación",
		meta: {
			title: `Canonical seat: Iglesia Mayor de la Encarnación${suffix}`,
			description:
				"The Iglesia Mayor de Nuestra Señora de la Encarnación in Motril, the brotherhood's canonical seat: the parish, the chapel of the Santo Sepulcro, the altarpieces and the lost chapel of the Dolores.",
			keywords: "Iglesia Mayor de la Encarnación, Motril, canonical seat, chapel of the Cristo Yacente, chapel of the Dolores, altarpiece",
		},
		eyebrow: "Church and chapels",
		lead: "The brotherhood has its canonical seat in the parish of the Iglesia Mayor de Nuestra Señora de la Encarnación, in Motril.",
		pagesTitle: "In this section",
		intro: {
		  "title": "Our canonical seat",
		  "paragraphs": [
		    "The Iglesia Mayor de Nuestra Señora de la Encarnación is the brotherhood’s home in Motril. Our titular images are venerated here, at the altar of the Virgin of Sorrows and in the chapel of the Santo Sepulcro.",
		    "The history of the church, its chapels and its altarpieces tells the story of the heritage and devotions that have connected the brotherhood with this parish over time."
		  ]
		},
		parish: {
		  "title": "History of the Iglesia Mayor",
		  "summary": "Five centuries of the Iglesia Mayor de la Encarnación: its construction, defensive role, chapels and devotions, Belluga’s legacy and rebuilding after the Civil War.",
		  "sections": [
		    {
		      "id": "origen",
		      "title": "From the Nasrid town to the church of the Encarnación",
		      "paragraphs": [
		        "The history of the Iglesia Mayor is closely connected with Motril’s transformation following its incorporation into the Crown of Castile. The conquest of 1489 and the building of the church were separate events: construction began over twenty years later, during the reorganisation of the town’s religious and civic spaces. Its position beside the main square made it a defining feature of the urban centre.",
		        "Before the Iglesia Mayor existed, Christian worship took place in the former main mosque, blessed and turned into the parish of Santiago. It stood in what is now calle Zapateros and used as its bell tower a free-standing minaret, known as the Torrecilla, joined to the building by a wooden drawbridge. It was a small church, ill suited to a growing town. In 1502 a papal bull authorised a new church and endowed it with the property of Motril’s former mosques. Work did not begin until 4 October 1509, when the archbishop of Granada empowered the vicar Gonzalo Hernández de Herrera to start building.",
		        "Manuel Domínguez García dates the foundation stone to 8 November 1510, the completion of building work to 30 November 1514 and the consecration to 1515. The church occupied the site of the former Alixara mosque, north of the old Nasrid centre. Its construction is attributed to the Granada master builder Alonso Márquez.",
		        "The Alixara mosque, also called the mosque of the Rock, served the Manjón quarter. To raise the church on that small hill, many Mudéjar houses had to be demolished, and the foundations were laid with stones from the Muslim town wall and from the mosque itself. Beside the door onto the main square, now the plaza de España, a stone tablet in Latin and Gothic lettering recorded that Archbishop Antonio de Rojas had built the church in 1514.",
		        "The church completed in 1514 did not include all the dependencies visible in photographs taken before the Civil War. Growth continued over several centuries: the transept, chapels, accommodation for clergy and private foundations gradually changed its original organisation. The Iglesia Mayor’s history therefore extends far beyond a single construction date. It encompasses the needs of a parish, the initiatives of its benefactors and successive periods of destruction and recovery."
		      ]
		    },
		    {
		      "id": "arquitectura",
		      "title": "The Gothic-Mudéjar church and its interior",
		      "paragraphs": [
		        "The sixteenth-century core followed Granada’s Gothic-Mudéjar tradition. It covered only the main body of the present church, from the west end, where the choir now stands, to the chancel arch of the transept, where it was closed by a rammed-earth wall. It stood free, with all four façades visible. Its plan was a Latin cross inscribed in a rectangle: a single nave with large arches and eight chapels between the buttresses, a raised rectangular main chapel, slightly broader than the nave, beyond the chancel arch, and a raised choir at the west end. Manuel Gómez-Moreno recorded a nave 23.5 metres long and 8.5 metres wide, and a main chapel only 9 metres wide and 4 deep, so that the whole space led the eye towards the altar.",
		        "Construction was both careful and quick. The foundations, five bricks wide, were filled with rubble, lime and sand and left to harden for almost a year. On them rose walls about 110 centimetres thick, built with courses of brick framing panels of masonry and rammed earth. The outside was left bare, while the inside received three coats of plaster and was later whitewashed. The building is essentially Mudéjar: reddish brick, almost windowless, with late Gothic pointed diaphragm arches dividing the nave into groin-vaulted bays and resting on Doric-Tuscan piers. Remains of the mosque can still be seen in the western part of the building.",
		        "The façades were very plain, broken only by simple windows and two brick doorways with pointed arches framed by an alfiz. The main door opened in the south wall onto the main square; the one at the west end was smaller and may once have had a tiled frieze. At first there was no tower: part of the old minaret served as a bell tower. In 1530 a square tower of five storeys in brick and masonry, with paired bell openings on each side, was built at the corner of the north and west walls. The earthquake of 1804 brought it down, and the present bell tower was built in its place.",
		        "The original interior was very different from today’s. The raised choir, without stalls, rested on two pointed arches supported by a pier that was replaced in 1588 by a jasper column. The high altar stood very high, reached by a flight of nine steps flanked by two small vaulted chapels in private ownership. Its altarpiece was small, of gilded wood and Renaissance design, crowned by a dark crucifix known as the Cristo de Guájar. The baptismal chapel occupied the last chapel on the south side; in 1580 the stonemason Pierre Macera gave it a marble floor and a jasper font."
		      ]
		    },
		    {
		      "id": "fortaleza",
		      "title": "The church and the defence of Motril",
		      "paragraphs": [
		        "Motril’s coastal location shaped the life of the town in the early modern period. Attacks by Turkish and Barbary pirates made stronger defences and places of refuge a necessity. The brotherhood’s historical documentation recalls this setting when explaining the fortress-like character of the Iglesia Mayor.",
		        "Alonso Márquez built the church as a fortress, so that besides being a place of worship it could shelter the townspeople during a raid, as one more element of the coastal defence system. By the mid-sixteenth century both doors were sheathed with iron plates and protected by machicolations. In front of the south wall ran a thick stretch of wall that covered the main door and turned towards the west door, and both entrances were guarded by crenellated towers. The west door also had a traverse wall, an iron portcullis and a moat with a drawbridge. The whole upper part of the building had parapets, battlements, arrow slits and gunports.",
		        "The defences were strengthened in several stages. The first responded to the corsair raids of Barbarossa’s son and of the Sharif between 1545 and 1549. In 1552 machicolations were built over the entrance doors; the one over the west door survives. Between 1565 and 1568 the church was adapted to artillery, with earth ramparts, moats, traverses and gun towers at the south door, and a barrel-vaulted nave was added for the baptismal chapel together with a covered porch.",
		        "Two bastions with loopholes were raised at the south-west and north-east corners, designed by Luis Machuca on the principles of bastioned fortification and built by the Granada bricklayer Juan Trujillo. From them artillery could cover all four sides. One of them survives as the torre de la Vela. Parallel to the north wall, some ten metres from the church, another stretch of wall with gunports and battlements joined the eastern bastion to the bell tower; its gate was also defended by a portcullis, a deep moat and a drawbridge. Inside this enclosure lay the parade ground. Around 1539 a cistern and a bakery had been built on the west side to withstand a siege.",
		        "Defence is part of the building’s history alongside its liturgical use. José Policarpo Cruz Cabrera specifically studied its transformation into a military stronghold during the sixteenth century. His research places the church’s appearance within a process of adaptation to Motril’s security needs, extending beyond questions of architectural style.",
		        "Once the danger had passed and the church became a collegiate church in the eighteenth century, successive enlargements hid this defensive appearance. The rebuilding after the Civil War removed many Baroque additions and largely restored it. Recent work on the surroundings has given new life to the parade ground, which now hosts concerts.",
		        "The church served both as a place of celebration and as a building associated with protecting the community. Its fabric belongs within the wider history of threats, vigilance and defensive works along Granada’s coast. Seen from the square, its exterior retains that imposing presence, despite the changes it has undergone since its earliest years."
		      ]
		    },
		    {
		      "id": "crucero",
		      "title": "The seventeenth-century enlargement and Ambrosio de Vico’s transept",
		      "paragraphs": [
		        "A new building campaign began in the early seventeenth century. In 1603 an enlargement was planned around a transept in a classical architectural language, associated with Ambrosio de Vico. It replaced the original sanctuary and changed the organisation of the sixteenth-century church.",
		        "The transept became a major setting for the town’s devotions. The chapel of the Dolores closed its Epistle-side arm; at the opposite end stood the chapel of Jesús Nazareno, dated by López-Guadalupe to 1767. His study explains how these additions strengthened the building’s transverse axis and its characteristic T-shaped arrangement.",
		        "This layout also changed over time. Before the Nazareno chapel was built, that area had housed the choir, which moved to the west end in 1761. The alteration reveals the relationship between the building’s history, the organisation of its clergy and the placement of its principal devotional images. The 1937 plan records the accumulated result of these changes shortly before the explosion destroyed a crucial part of the complex.",
		        "That plan must be read with later additions in mind. It records much more than Alonso Márquez’s church: it shows a building that had expanded to include distinct places of worship, among them the chapels of the Dolores and the Soledad and the altar of the Santo Entierro. Its value lies in showing the relationship between the main body, the transept and the spaces subsequently lost.",
		        "Historical photographs complement the plan. Exterior views record structures and roofs that no longer survive; interior photographs provide glimpses of furnishings that were also lost. Comparing these records with the present building helps explain how its current simplicity coexists with the memory of a church enriched and subdivided through successive endowments."
		      ]
		    },
		    {
		      "id": "devociones",
		      "title": "Sacrament, burial and processions: the life of the parish",
		      "paragraphs": [
		        "The Iglesia Mayor’s importance extends beyond architecture. For centuries it was a centre of worship, spiritual support and funerary remembrance for Motril’s inhabitants. Major feasts were celebrated here, important devotional images were venerated and brotherhoods carried out a substantial part of their religious life within its walls.",
		        "By December 1534 the Esclavitud del Santísimo Sacramento was established in the parish. The assembled documentation records its dedication to Eucharistic worship and its practice of accompanying members’ funerals with twelve candles. Sacramental and funerary duties were closely connected: membership involved obligations of worship alongside assistance and accompaniment at death.",
		        "The Esclavitud renewed its constitutions in 1721 under Archbishop Francisco Perea y Porras. This tradition places the present brotherhood’s sacramental role within a much longer parish history. It represents a devotional inheritance in the same church; it does not, by itself, demonstrate legal continuity between every corporation that worshipped there.",
		        "The Encarnación was also the setting and departure point for the Santo Entierro. In 1650 Tomás de Aquino y Mercado, a priest and chaplain of the church, described two Good Friday processions: the Nazarenes in the morning and the burial of Christ in the afternoon. His account emphasises the attendance of visitors from other towns, demonstrating the celebrations’ wider importance.",
		        "The parish’s connection with civic life continued in the eighteenth century. The brotherhood’s historical account records a municipal grant of six hundred reales for the Santo Entierro procession in 1753. When the procession was suspended, its organisers sought permission to spend the money on a new sepulchre for the Recumbent Christ, because the float of the urn was badly deteriorated. The episode shows how worship, artistic heritage and municipal involvement converged around celebrations departing from the Iglesia Mayor."
		      ]
		    },
		    {
		      "id": "belluga",
		      "title": "Belluga, the collegiate church and his funeral rites",
		      "paragraphs": [
		        "Cardinal Luis Antonio Belluga y Moncada maintained close ties from Rome with the Iglesia Mayor of his home town. He established chaplaincies, endowed religious observances and promoted the building of the chapel of Nuestra Señora de los Dolores. His involvement strengthened both the church’s artistic heritage and the resources supporting its worship.",
		        "One of his principal initiatives was to promote the elevation of the Iglesia Mayor to collegiate status. The brotherhood’s documentation cites a bull of Benedict XIV dated 21 November 1742; López-Guadalupe refers to an erection in 1744 and confirmation in 1748. The process was completed after the cardinal’s death, carrying forward his plans for Motril’s church.",
		        "On 28 June 1743, funeral rites for Belluga were held in the new chapel of the Dolores within the Iglesia Mayor, at the initiative of its chaplains. Luis López Guixarro preached the sermon, whose printed edition preserves the memory of the ceremony. The celebration honoured the benefactor in the place of worship he had founded in Motril."
		      ]
		    },
		    {
		      "id": "musica",
		      "title": "The organ, the choir and musical memory",
		      "paragraphs": [
		        "Music was present in the Encarnación from its earliest decades. Juan Ruiz Jiménez documents an organ built in 1521–1522 by Bartolomé Alguacil, organ builder of Granada Cathedral. Juan Palomares appears as a salaried organist in 1522; he was succeeded by Blas de Roa, who also served as sacristan. This is early evidence of the church’s musical organisation.",
		        "That first instrument must be distinguished from organs installed in later periods. The present chapel of the Santo Sepulcro stands beneath the former location of the old organ, before its destruction. This location does not establish that the lost instrument was the same one built in the sixteenth century.",
		        "In the eighteenth century, Belluga’s foundation strengthened the connection between music, liturgy and remembrance. Its endowed observances included the singing of the Stabat Mater, the sequence contemplating Mary’s sorrow at the foot of the cross. The brotherhood’s documentation connects this practice with ceremonies in the chapel of the Dolores and the Friday of Sorrows.",
		        "The destruction of the chapel ended the material continuity of that setting. In 2004 the Stabat Mater celebration was revived through collaboration between the Town Council and the brotherhood. Its return to the Iglesia Mayor preserves an aspect of Belluga’s intangible legacy: a tradition of prayer and music associated with the church, alongside the altarpieces and objects that once enriched it.",
		        "The memory of the organ lives on. In February 2006 a committee promoted by Juventudes Musicales, with the support of the Town Council, the parish, the Federation of Brotherhoods and the Obra Social of Cajagranada, was set up to give the Iglesia Mayor an organ again. The Andalusian Centre for Musical Documentation stated that the instrument destroyed in the war could be rebuilt exactly as it was, because its technical specifications have survived."
		      ]
		    },
		    {
		      "id": "patrimonio",
		      "title": "Chapels, paintings and relics of the lost church",
		      "paragraphs": [
		        "The Encarnación’s historical heritage accumulated through successive contributions. It brought together brotherhood images, altars dedicated to different devotions and objects used in parish worship. The chapel of the Dolores was a particularly distinctive ensemble, both for the Roman origin of much of its endowment and for Belluga’s detailed arrangement of its programme.",
		        "The inventory examined by López-Guadalupe describes an altarpiece centred on a painting of the Virgin of Sorrows. It included relics associated with Christ and Mary: a thorn attributed to Christ’s crown, a Lignum Crucis and fragments attributed to the Virgin’s veil and hair. Relics of the Roman martyr Saint Innocent were placed beneath the altar table. These identifications are those of the historical inventory.",
		        "The paintings, reliquaries and vestments were deliberately arranged. The inventory specified their locations and allows the ensemble to be studied as a programme centred on Christ’s Passion, Mary’s compassion and the founder’s devotions. Documentary research can recover part of that arrangement even though the architectural setting no longer exists.",
		        "The titular painting in Belluga’s chapel must be distinguished from the sculpted images of the Virgin of Sorrows that took part in processions. The parish’s history includes related works and devotions, but its sources do not all describe a single object. Photographs of the former Dolorosa’s altar, chapel inventories and studies of its paintings need to be read with that distinction in mind.",
		        "The 1937 plan and pre-war photographs are therefore essential records. They locate the devotions within the building and preserve the memory of its altars. Examining them explains the extent of the loss more fully than photographs of the ruins alone."
		      ]
		    },
		    {
		      "id": "reconstruccion",
		      "title": "1936 and 1938: artistic losses and the destruction of the transept",
		      "paragraphs": [
		        "The Spanish Civil War caused a profound break in the history of the Iglesia Mayor. Damage in 1936 affected images, altarpieces and other objects of worship. The brotherhood’s former Dolorosa was lost, leaving the organisation deprived of a defining part of the heritage it had assembled since its formation in 1931.",
		        "The historical account records that some pieces survived because they were outside the church. The Virgin’s processional float was in a brother’s warehouse, while embroidered garments were kept in the home of her former dresser. Their survival would matter greatly when worship was restored after the war. They illustrate how private safekeeping preserved fragments of a much larger ensemble.",
		        "Between July 1936 and February 1937 the church was used as a military building, and part of the chapel of the Dolores served as an ammunition store.",
		        "The destruction of images and furnishings should be distinguished from the architectural disaster of January 1938. On the twenty-first of that month, ammunition stored in the crypt of the chapel of the Dolores exploded. The blast devastated part of the transept and its chapels, including structures that had survived the earlier damage. Belluga’s foundation ceased to exist as a built space.",
		        "The explosion brought down the roof of the transept and opened a crater almost six metres deep in the floor, and it also caused casualties. The central nave, the Mudéjar door onto the plaza de España, the torre de la Vela and part of the old wall survived.",
		        "Analysing the photographs taken after the explosion, López-Guadalupe notes that the building was severed at the arch connecting the transept with Saint Teresa’s altar. The collapse also affected the neighbouring chapel of Saint John Nepomuk, whose decorative remains can be identified in the photographs. The loss extended across a whole sector of the church.",
		        "The two views, dated to 1938, that accompany this section show the exterior of the transept and the ruined chapels. The interior photograph preserved in the archive of the Patronato de la Alhambra y Generalife provides another record of the building’s condition, but its date is unconfirmed. It is presented as historical evidence without assigning it to either episode.",
		        "Rebuilding restored a place of worship to the town without recovering everything that had existed before. The brotherhood’s historical account dates the reopening to February 1943, with the transept and main nave restored. Lack of funds prevented the rebuilding of the former chapels. An essential part of the church survived, while spaces that had shaped its appearance and religious life for centuries were left out.",
		        "The rebuilding was carried out by the Servicio Nacional de Regiones Devastadas under the architect José Robles Jiménez. He followed Ambrosio de Vico’s design for the transept, reused even the stones and bricks from the rubble and removed additions that had disfigured the original appearance of the church. Today the nave is divided into five bays by pointed diaphragm arches, with brick groin vaults and deep chapels between the buttresses, roofed with walkable terraces. The fifth bay, with double chapels, was the old sanctuary and leads into the T-shaped enlargement of 1603: a classical transept and a flat-ended sanctuary, full of light and covered with sail vaults."
		      ]
		    },
		    {
		      "id": "interior",
		      "title": "Furnishing the church after 1945: the high altarpiece and later reforms",
		      "paragraphs": [
		        "After the reopening, the first efforts went into paying for the building work. From 1945 the parish acquired and, above all, received as gifts a number of images, but altarpieces and other furnishings had to wait a few years. Of the high altar from before the explosion, a painted altarpiece made to reopen the church after the troops left, only the decoration of the arch and pilasters framing it remained, inspired by the entrances to some chapels in Granada Cathedral.",
		        "The first major decorative work was the high altarpiece. Planned from 1948, it was made by the Granada artist José Santiesteban González in masonry with painted and gilded plasterwork, and was finished at the end of 1950. On a grey marble base it had two tiers: in the lower one, between pairs of giant classical columns, the great canvas of the Annunciation; in the smaller upper tier, a painting of the Good Shepherd between panelled pilasters beneath a broken pediment. The white of the whole ensemble, relieved only by gilded mouldings and cornices, emphasised its Neoclassical character. The arch and pilasters of the east wall were restored, although the two roundels with vases of lilies that completed their decoration were not.",
		        "In front of the altarpiece stood a wooden monstrance throne by the sculptor Eduardo Espinosa Cuadros. On a circular drum holding the tabernacle rose eight Corinthian columns supporting a hemispherical dome crowned by a cross, all painted to imitate red and green jasper, with gilded details. From 1951 came a new pulpit, the first side altarpieces and several paintings lent by the archdiocese. Crystal chandeliers were hung in the arches of the nave and wall lamps on its piers, and enamel Stations of the Cross and several pairs of sconce mirrors completed the furnishings. The photograph from the 1960s shows that interior, with the sanctuary raised on steps and closed by a railing.",
		        "The reforms required by the Diocesan Commission for Sacred Art between 1969 and 1971 changed this appearance. The chandeliers and other decorative elements were removed and the high altarpiece was altered. The Good Shepherd was taken from the upper tier and now hangs over the sacristy door. Part of the entablature was removed to raise the Annunciation, which the monstrance throne had partly hidden. The throne was moved back and lost two of its columns, so that the altar table stood free and Mass could be celebrated facing the people, as the liturgical reform required. The altarpiece was entirely repainted to imitate jasper, although the gilding was kept.",
		        "The last major remodelling of the sanctuary took place in 2005. The floor was renewed, the railing removed and the altar lowered: the old flight of steps gave way to two low steps, bringing the sanctuary closer to the level of the nave and the faithful. The eight-column monstrance throne was moved to the west end of the church, beside the baptismal font, where it now shelters the image of the Dulce Nombre de Jesús. Before the altarpiece its place is now taken by the Santísimo Cristo de la Buena Muerte. The altarpiece was repainted once more, this time including its gilded parts."
		      ]
		    },
		    {
		      "id": "anunciacion",
		      "title": "The Annunciation by José María de Arango",
		      "paragraphs": [
		        "Since 1950 the high altarpiece has been presided over by a large canvas of the Annunciation, the mystery of the Incarnation of the Word to which the church is dedicated. It measures 3.75 by 3.04 metres and keeps an elegant period frame with gilded carving on a green ground. A small painted scroll in the lower left corner bears the signature \"J.M. de Arango Excogitavit et pinxit, 1816\".",
		        "Its painter, the Sevillian José María de Arango (1790–1833), was the most distinctive representative of Neoclassicism in the Seville school and the first to try to break away from the Murillo models that dominated painting in the city. He trained at the Real Escuela de las Tres Nobles Artes, where he later taught; in 1818 he became a supernumerary member of the Academy of San Fernando and in 1825 deputy of painting at the Seville academy. He enjoyed great prestige: Francisco de Goya stayed in his house in 1817 while painting Saints Justa and Rufina for Seville Cathedral. He died in Seville of cholera on 4 November 1833.",
		        "The scene follows Saint Luke’s Gospel (Lk 1:26–38). On the right, the Virgin, dressed in red with a blue mantle and white veil, opens her left arm and places her right hand on her heart in acceptance. To her left, on a bank of clouds, the Archangel Gabriel, in a green tunic, holds a lily, symbol of Mary’s purity, and points to the Holy Spirit, who appears as a dove at the top among angels and cherubs. A tiled floor drawn in perspective, a table with a scroll, a footstool and a basket with a cloth, a sign of the Virgin’s diligence, complete a composition arranged on a diagonal. Its clear light and bright palette place it among the painter’s finest works.",
		        "The painting almost certainly comes from the Carthusian monastery of Santa María de las Cuevas in Seville. After the French invasion, the monks returned in 1816 and commissioned four large canvases of the life of the Virgin from Arango for their church. With the suppression of the monasteries in 1835 its works were dispersed, and the Annunciation passed into the collection of the Marquis of Bonanza, who displayed it in his museum in the former convent of Santo Domingo at Jerez de la Frontera. In 1910 the Belgian Huberto Meersmans bought that collection and showed it in his museum at the Carmen de los Mártires in Granada; the painting appears in the main hall during the historical art exhibition of June 1912.",
		        "In 1930 the carmen and its collection passed to the twelfth Duke of the Infantado, Joaquín Ignacio de Arteaga. After his death in 1947, his daughter, Sister Cristina de la Cruz Arteaga, sold many works to pay for the restoration of the monastery of San Jerónimo in Granada, this canvas among them. It was given to the Iglesia Mayor by Doña Ángela Núñez Sánchez, widow of Pérez Almazán, and has presided over the high altar since the end of 1950. Francisco Posadas Chinchilla’s study, published in 2014, made its painter and history known."
		      ]
		    },
		    {
		      "id": "arqueologia",
		      "title": "The foundations of the lost chapels",
		      "paragraphs": [
		        "Improvements to the church’s surroundings, including a drainage chamber along the north façade and an access ramp, made it possible to excavate several trenches beside its north and south façades. The excavation, published by Esther Moragas Moure and her team in the Anuario Arqueológico de Andalucía for 2010, recorded four phases of occupation.",
		        "The oldest levels contained scattered human remains, of adults and some children, from a sixteenth- and seventeenth-century cemetery outside the walls. Above them appeared the foundations of the eighteenth-century chapels. In the south garden, walls running at right angles to the façade may belong to an annex of Belluga’s chapel of the Dolores, perhaps its sacristy. On the north side the excavators identified the entrance hall of the chapel of Jesús Nazareno, with remains of its floor and of the arched doorway into the transept, walled up after the explosion; another room of the same chapel, with a fired-clay floor and niches; and the probable sacristy of the chapel of the Sagrado Corazón, with a hydraulic-tile floor and a flight of three steps. A seventeenth- and eighteenth-century cobbled pavement also came to light.",
		        "The 1938 fills contained mouldings, pieces of grilles, floor tiles from the chapels and even a fragment of an inscription, together with bullets and cartridge cases. In the mid-twentieth century the area was levelled with a layer of mortar over the rubble and became a public thoroughfare. Beneath the squares around the church, the traces of the chapels lost in the explosion remain, among them the chapel Belluga dedicated to Our Lady of Sorrows."
		      ]
		    },
		    {
		      "id": "salvador-huertas",
		      "title": "Salvador Huertas Baena and the revival of parish life",
		      "paragraphs": [
		        "Salvador Huertas Baena served as parish priest of the Iglesia Mayor de la Encarnación and archpriest of Motril. His name is associated with parish life during the rebuilding of the church and the revival of its devotions after the Spanish Civil War.",
		        "Javier Castro Martín, who worked on the rebuilding, dates the work to 1942 and identifies the master builder as José Huertas Baena, the parish priest’s brother. He also recalls that Salvador authorised the transfer of an altar stone from the ruined hermitage of San Sebastián for use in the Encarnación’s high altar.",
		        "His connection with the brotherhood is recorded in his blessing of Domingo Sánchez Mesa’s new Recumbent Christ on 21 March 1948. The image was first carried in procession five days later, on 26 March, restoring the Santo Sepulcro’s presence in the town’s Santo Entierro."
		      ]
		    },
		    {
		      "id": "cofradia",
		      "title": "The restoration of worship and the Iglesia Mayor today",
		      "paragraphs": [
		        "The restoration of the building was accompanied by the revival of its devotions. In 1947 former members and new supporters reorganised the Santo Sepulcro. The following year brought Domingo Sánchez Mesa’s Recumbent Christ, restoring worship of the titular image and its place in the Santo Entierro. In 1951 the brotherhood received Antonio Illanes’s new Virgin of Sorrows, first carried in procession in 1952.",
		        "The float and garments that had survived outside the church were used during this new period. Their reuse connected pre-war devotion with the new images, even though the church receiving them had lost much of its former furnishing. Recovery proceeded gradually, supported by members and other devotees.",
		        "A major milestone was Manuel González Ligero’s altarpiece, blessed on 31 January 1960. Made of wood with gilded carving and polychromy imitating jasper, the neo-Baroque altar was conceived for both titular images: the Virgin above the body of Christ, which occupied a glass-fronted recess below. The work helped enrich the parish interior after the wartime losses.",
		        "Since 1982 the Santo Sepulcro has been venerated in its processional urn in the chapel beneath the former location of the organ. In June 2005 the renovated chapel and its marble altarpiece, designed by a member and funded by the brotherhood, were blessed. The lower recess in the Virgin’s altar ceased to be used when the present chapel was created and is now covered. Both settings are explored in the dedicated altar and chapel subpage.",
		        "The Iglesia Mayor remains the brotherhood’s home within the parish community. Its third-Sunday Mass, worship of its titular images, the Stabat Mater and collaboration at Corpus Christi are expressions of that relationship. Members also participate in parish celebrations from Ash Wednesday to the Holy Week liturgies and Easter Vigil.",
		        "The present church brings together several periods: its Gothic-Mudéjar origins, its enlarged early modern transept, the absence of the destroyed chapels and artistic contributions made after the war. Photographs, plans and written records make that history legible alongside the spaces still used for worship. Preserving its memory means attending both to the surviving building and to the heritage and ceremonies that explain its place in Motril."
		      ]
		    }
		  ]
		},
		retablos: {
			summary: "The González Ligero altar and the chapel of the Santo Sepulcro, with its marble altarpiece.",
			title: "The Virgin’s altar and the chapel of the Santo Sepulcro",
			paragraphs: [
				"The brotherhood funded the two altarpieces where its titular images are venerated in the Iglesia Mayor: the altar of Nuestra Señora de los Dolores and the marble altarpiece in the chapel of the Santo Sepulcro.",
				"The Virgin’s altar is the work of Motril sculptor Manuel González Ligero. In neo-Baroque style, it is made of wood with gilded carving and polychromy imitating jasper. Work on it began in 1959 and it was blessed on 31 January 1960.",
				"The altar was conceived to accommodate both titular images: beneath the Virgin, a glass-fronted recess was provided to hold the body of Nuestro Padre Jesús. This space ceased to be used when the present chapel of the Santo Sepulcro was created and is now covered over.",
				"Since 1982 the Santo Sepulcro has been venerated in its processional urn in the chapel beneath the former location of the Iglesia Mayor’s organ, which was destroyed. In June 2005 the renovated chapel and its marble altarpiece, designed by a member and funded by the brotherhood, were blessed. The sketch and photographs of the installation and blessing document this renovation and its contribution to the parish’s artistic heritage.",
			],
		},
		dolores: {
			summary: "The chapel commissioned by Cardinal Belluga and lost in 1938.",
			title: "The lost chapel of the Dolores",
			capilla: {
				title: "The Royal Chapel of Our Lady of Sorrows",
				paragraphs: [
					"In 1721 Belluga founded several chaplaincies in the Iglesia Mayor, one of which, in the chapel of the Ramírez family, was to be dedicated to Our Lady of Sorrows. In 1729 he decided to build a new chapel, and the town council granted him the site the following year. The work was contracted in August 1733 with the architect José de Bada, master of works of the cathedrals of Granada and Málaga, and was finished by mid-1737.",
					"The chapel closed the Epistle-side arm of the transept. It had a square plan with chamfered corners, a burial vault, its own sacristy and a dome with a lantern, after the model of the chapel of Saint Philip Neri in the Chiesa Nuova in Rome. The altarpiece sent from Rome did not fit, and the cardinal, according to Ortiz del Barco, ordered its crowning section to be cut down.",
					"It was an autonomous chapel, governed by its chaplains under the protection of the archbishops of Granada. The cardinal had granted the king the patronage of all his pious works, which is why it was called a Royal Chapel and an anniversary Mass was celebrated in it for the kings.",
					"On 15 June 1737 Belluga wrote from Rome to Archbishop Tueros: a Dutch ship would leave Civitavecchia with everything belonging to the chapel and a most devout copy of Our Lady of Sorrows. On 29 July the archbishop replied that it had arrived on the beach of Motril. The relics were first placed in the sanctuary of the Virgen de la Cabeza and then taken to the Iglesia Mayor.",
				],
				interior: {
					title: "The interior according to the 1737 inventory",
					paragraphs: [
						"The 1737 inventory allowed López-Guadalupe to reconstruct the layout of the chapel. It was presided over by a single-bay Roman altarpiece with Solomonic columns, holding the Italian titular canvas of Our Lady of Sorrows, with its purple silk curtain, and a reliquary with a relic of the True Cross, a thorn from Christ's crown, a fragment of the veil and a hair of the Virgin. Under the altar table lay the body of the martyr Saint Innocent.",
						"On the pilasters were silver reliquaries, the bodies of four catacomb martyrs and canvases of the Flagellation, the Death of Saint Joseph, Saint Francis of Assisi and Saint Aloysius Gonzaga. In 1931 the Motril press called the chapel a \"filial of Saint John Lateran in Rome\" and highlighted the thorn from the crown.",
					],
				},
				fin: "The chapel was lost on 21 January 1938, when the munitions stored in its crypt exploded. A few liturgical objects survived and are now kept by the parish: a set of silver candlesticks, which usually accompany the monstrance in the Corpus Christi procession, the lectern and the holy-water vessel. The Iglesia Mayor reopened in February 1943 without the transept chapels.",
				fotos: {
					dibujo: "The drawing by Garrido del Castillo is the only detailed view of the chapel known.",
				},
			},
			letran: {
				title: "Aggregation to the Basilica of Saint John Lateran (1740)",
				paragraphs: [
					"In 1912 Juan Ortiz del Barco published in the Revista de la Sociedad de Estudios Almerienses letters of the Chapter of the Basilica of Saint John Lateran, dated 28 January 1740, aggregating and incorporating into the basilica the Royal Chapel of the Dolores of Motril. The text calls it the chapel dedicated to the Virgin under the title of the Seven Sorrows, in the Iglesia Mayor of \"Hexis\", the name used for ancient Sexi.",
					"That same year, 1740, the Confraternity of Our Lady of the Seven Sorrows was founded in the chapel.",
				],
			},
			historyLink: "The life and legacy of Cardinal Belluga",
			sources: "Main sources: the brotherhood's documentation and its 2019 historical report, J. J. López-Guadalupe Muñoz (Imafronte, 2003-2004), J. A. Díaz Gómez (2015), F. D. Larrosa Gil (2024), J. Ortiz del Barco (1912) and M. Domínguez García (El Faro de Motril, 2022).",
		},
		hours: {
			summary: "The brotherhood’s monthly Mass and links to worship and contact information.",
			title: "Opening times and Masses",
			missing: "opening times of the church and of the parish Masses",
			text: "The brotherhood holds its monthly Mass on the third Sunday of each month.",
			cultosLink: "See the brotherhood's devotions",
			contactLink: "Contact and address",
		},
		galleryTitle: "Images",
	},

	junta: {
		title: "Governing Board",
		meta: {
			title: `Governing Board${suffix}`,
			description: "Offices and committees of the Governing Board of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores of Motril.",
			keywords: "Governing Board, hermano mayor, chaplain, secretary, treasurer, committees, brotherhood, Motril",
		},
		eyebrow: "Brotherhood governance",
		lead: "The Governing Board (Junta de Gobierno) leads the brotherhood on behalf of its members.",
		intro: {
			title: "How it is organised",
			paragraphs: [
				"The brotherhood is governed by its General Chapter (Cabildo General), made up of its members, and by the Governing Board. The Archbishop of Granada is Hermano Mayor nato (Senior Brother by right).",
				"Brothers and sisters take part in the governance of the brotherhood without distinction.",
			],
			honoursLink: "See Titles and Honorary Brothers",
		},
		officers: {
			title: "Offices",
			note: "[PEND] The current membership will be published here once it is confirmed.",
			items: {
				hermanoMayor: "Comisario Presidente (hermano mayor)",
				teniente: "Teniente de Hermano Mayor (Deputy Senior Brother)",
				secretario: "Secretary",
				tesorero: "Treasurer",
				consiliario: "Consiliario (Chaplain)",
			},
		},
		vocalias: {
			title: "Committees",
			paragraphs: ["The Governing Board shares out its work among committees. Among them are those for charity, formation and youth."],
			items: {
				caridad: "Charity committee",
				formacion: "Formation committee",
				juventud: "Youth committee",
				otras: "Other committees",
			},
		},
		pastLink: "See the list of past Hermanos Mayores",
	},

	hermanosMayores: {
		title: "Hermanos mayores",
		meta: {
			title: `Hermanos mayores${suffix}`,
			description: "The Hermanos Mayores and presidents of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores of Motril since its foundation in 1931.",
			keywords: "hermanos mayores, presidents, history, Cofradía del Santo Sepulcro, Motril",
		},
		eyebrow: "Line of succession",
		lead: "Those who have led the brotherhood since its foundation in 1931.",
		intro: {
			title: "At the head of the brotherhood",
			paragraphs: [
				"According to the brotherhood's Statutes, its Hermano Mayor (Senior Brother) is the Archbishop of Granada. The person who chairs the Governing Board and legally represents the brotherhood is the Comisario Presidente (President), traditionally called the hermano mayor. Since 1931 this office has been held by brothers and sisters who guided the brotherhood through its foundation, its post-war reconstruction and its growth to the present day.",
				"Above them all, the Archbishop of Granada has been Hermano Mayor nato since the first Constitutions of 1935, and King Juan Carlos has been Honorary Hermano Mayor since 2007.",
			],
			honoursLink: "Titles and Honorary Brothers",
		},
		listTitle: "Presidents of the brotherhood",
		items: [
			{ date: "1935-1936", title: "Manuel Pérez Reina", text: "President of the brotherhood from its foundation in 1931, with José Arroyo as vice-secretary. He led the collections for the first procession and for that of 1932." },
			{ date: "1947-1961", title: "Francisco Rubiño Herrera", text: "Treasurer of the brotherhood in 1935 and designer of the float of Nuestra Señora de la Soledad. His term saw the arrival of the new Recumbent Christ by Domingo Sánchez Mesa, the Dolorosa by Antonio Illanes and the altarpiece of the titular images, blessed in 1960." },
			{ date: "1961-1966", title: "Joaquín Robles Estévez", text: "In October 1961, the year his term began, the brotherhood named his predecessor, Francisco Rubiño Herrera, and Miguel Chinchilla Bueno Honorary Brothers, and presented its first Honorary Brother medal." },
			{ date: "1966-1974", title: "Fernando Valdivieso González", text: "He led the brotherhood in the years after the Council, a time of crisis for popular piety. In 1974, the last year of his term, the procession was suspended." },
			{ date: "1975-1988", title: "Francisco Posadas Estévez", text: "In 1975 the brotherhood returned to the streets with the float of the Urn. During his term young members drove the recovery, and between 1982 and 1986 the float of the Santo Sepulcro was completely renewed." },
			{ date: "1988-1997", title: "Francisco Blasco Rojas", text: "He was already among the members in 1948, the year the new Recumbent Christ first went out in procession. During his term, in 1989, the refurbishment of the float of Nuestra Señora de los Dolores began." },
			{ date: "1997-2005", title: "Juan Luis Valdivieso Amate", text: "In June 2005, the year his term ended, the refurbished chapel of the Santo Sepulcro was blessed, with its new marble altarpiece." },
			{ date: "2005-2010", title: "Abraham Ortega Moreno", text: "Hermano Mayor during the 75th anniversary of the foundation, when the brotherhood offered King Juan Carlos the title of Honorary Hermano Mayor, which he accepted on 31 October 2007." },
			{ date: "2010-2015", title: "Fernando Jiménez Artillo", text: "Under his leadership the brotherhood added Cardinal Belluga's coat of arms to the jewels of Nuestra Señora de los Dolores, on the 350th anniversary of his birth." },
			{ date: "2015-2019", title: "María del Carmen Jiménez Artillo", text: "Hermana Mayor when the City Council awarded the brotherhood the Gold Medal of Motril in February 2019." },
			{ date: "2019-2021", title: "José Joaquín Jerónimo Miranda", text: "Former secretary and float foreman of the brotherhood, he succeeded María del Carmen Jiménez Artillo." },
			{ date: "Since 2022", title: "David Correa Galeote", text: "Current Hermano Mayor. During his term the 75th anniversary of Nuestro Padre Jesús en su Santo Sepulcro has been celebrated, the new canopy of the Virgin's float has been unveiled and the Youth Group's procession with María Santísima de la Caridad has begun." },
		],
	},

	fines: {
		title: "Aims of the Brotherhood",
		meta: {
			title: `Aims of the Brotherhood${suffix}`,
			description: "The nine aims of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores of Motril, according to article 2 of its Statutes.",
			keywords: "aims of the brotherhood, Statutes, public worship, charity, formation, Holy Sepulchre, Motril",
		},
		eyebrow: "Worship, formation and charity",
		lead: "The brotherhood exists to offer public worship, live the faith, form its members and practise charity.",
		listTitle: "The nine aims",
		intro: "According to the Estatutos de la Cofradía, art. 2 (Statutes of the Brotherhood), approved by the ecclesiastical authority on 1 April 1997, the brotherhood's own aims are:",
		items: [
			"To promote public worship.",
			"To preserve the integrity of the faith and of Christian customs.",
			"To foster a more perfect life and devotion to the Divine Redeemer and his Most Holy Mother under the titles of Nuestro Señor Jesucristo Yacente en su Santa Sepultura and Nuestra Señora de los Dolores.",
			"To carry out apostolic activities, especially of piety and charity.",
			"To care for the formation of its members for the exercise of the apostolate.",
			"To foster fraternal bonds among its members and to provide them with assistance and protection.",
			"To promote relations with other brotherhoods, confraternities and pious associations, guided by respect and humility.",
			"To undertake works of assistance and of religious, cultural and social promotion.",
			"To foster the spirit of personal conversion and a deeper Christian life.",
		],
		cite: "Estatutos de la Cofradía, art. 2",
		closing: {
			title: "How they are pursued",
			paragraphs: [
				"All the brotherhood's activities aim at the development of these ends, and above all at fostering Christian life and the formation of its members in a lasting work of apostolate.",
			],
			cultosLink: "See the brotherhood's devotions",
			socialLink: "See the social work",
		},
	},

	titulos: {
		title: "Titles and Honorary Brothers",
		meta: {
			title: `Titles and Honorary Brothers${suffix}`,
			description:
				"Hermano Mayor nato, Honorary Hermano Mayor and Honorary Brothers of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores of Motril. Relations with other corporations of the city.",
			keywords: "Hermano Mayor nato, Honorary Hermano Mayor, Honorary Brothers, Motril City Council, Agrupación de Cofradías, Holy Sepulchre",
		},
		eyebrow: "Honours",
		lead: "The people and institutions the brotherhood has chosen to honour, or who form part of its corporate life.",
		nato: {
			title: "Hermano Mayor nato",
			paragraphs: [
				"The Archbishop of Granada is Honorary Brother and Hermano Mayor nato (Senior Brother by right) of the brotherhood. The first Constitutions of 1935 (art. 7) already provided for this, and the Statutes of 1997 retain it (Estatutos de la Cofradía, art. 13).",
				"The title has been held by Cardinal Agustín Parrado y García and by Archbishops Balbino Santos Olivera, Rafael García y García de Castro, Emilio Benavent Escuín, José Méndez Asensio, Antonio Cañizares Llovera, Francisco Javier Martínez Fernández and José María Gil Tamayo.",
			],
		},
		honorario: {
			title: "Honorary Hermano Mayor",
			paragraphs: [
				"His Majesty King Juan Carlos is Honorary Hermano Mayor of the brotherhood. The Chapter of Officers unanimously agreed to offer him the appointment on 8 September 2006, in connection with the 75th anniversary of the foundation. After the endorsement of the Archdiocese of Granada, the king accepted on 31 October 2007.",
			],
		},
		ayuntamiento: {
			title: "Motril City Council",
			paragraphs: [
				"The town council accompanied the Santo Entierro and helped to pay for it from early modern times: in 1686 it asked its members to light the procession with wax torches, after it had been unable to go out the previous year for lack of funds, and in 1753 it granted six hundred reales towards it. That constant presence is what makes the Santo Entierro the official procession of the city.",
				"Because of that link from the beginning, on 10 March 1951 the brotherhood named the City Council of Motril an Honorary Brother; it holds the style of Hermano Mayor Honorífico. Its representatives receive the brotherhood's insignia at each change of council, and every Good Friday the City Council accompanies the Santo Sepulcro.",
				"In February 2019 the City Council awarded the brotherhood the Gold Medal of Motril, in recognition of its history, its bond with the city and its care for one of the most representative expressions of the city's Holy Week. It was presented on 28 February, Andalusia Day, and Nuestra Señora de los Dolores wears it among her jewels.",
			],
		},
		parrocos: {
			title: "The parish priests of the Encarnación",
			paragraphs: ["The parish priests of the Iglesia Mayor de la Encarnación, the brotherhood's canonical seat, hold the title of Honorary Brothers."],
		},
		otros: {
			title: "Other Honorary Brothers",
			paragraphs: [
				"The brotherhood has named as Honorary Brothers deserving members and people linked to its devotion. According to its minute book:",
			],
			items: [
				"15 March 1948: Francisco González Carrascosa.",
				"12 October 1961: Francisco Rubiño Herrera and Miguel Chinchilla Bueno, deserving members.",
				"12 October 1961: the mayor of Motril, Juan Antonio Escribano Castilla, in a personal capacity.",
				"12 October 1961: the Minister of Housing, José María Martínez Sánchez-Arjona, a devotee of the brotherhood, who received the first Honorary Brother medal.",
				"Cavalry Brigadier General Juan Carlos Medina Fernández, who in 2023 gave his military sash to Nuestra Señora de los Dolores.",
				"The Guardia Civil del Mar (maritime Civil Guard), which accompanies the brotherhood every Good Friday.",
			],
		},
	},

	heraldica: {
		title: "Heraldry",
		meta: {
			title: `Heraldry: coat of arms and insignia${suffix}`,
			description: "Coat of arms, medal and insignia of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores of Motril.",
			keywords: "heraldry, coat of arms, cross potent, crown of thorns, bacalá, insignia, medal, Santo Sepulcro, Motril",
		},
		eyebrow: "Coat of arms and insignia",
		lead: "The signs by which the brotherhood is known: its coat of arms, its medal and its insignia.",
		emblem: {
			title: "The coat of arms",
			paragraphs: [
				"The brotherhood's coat of arms is dominated by a large red cross potent, whose arms end in crossbars, in the manner of the Jerusalem cross, the land of the Holy Sepulchre.",
				"Behind the cross, in black, are the instruments of the Passion: the crown of thorns, which encircles the centre of the arms, and, crossed in saltire, the ladder of the Descent from the Cross and the lance that pierced Christ's side. They are the signs of the Lord's death and burial, the mystery the brotherhood contemplates every Good Friday.",
				"Each element has its meaning. The crown of thorns joins the soldiers' mockery with the proclamation of Christ's kingship. The ladder recalls Joseph of Arimathea and Nicodemus, who took Jesus' body down from the cross to bury it. The lance refers to the pierced side from which, according to the Gospel of John, blood and water flowed, signs the Church's tradition has read as an image of the sacraments, especially the Eucharist. That is why the coat of arms also expresses the brotherhood's sacramental character.",
			],
		},
		medal: {
			title: "The medal",
			paragraphs: [
				"The brother's medal is a round piece of silver-plated metal that sums up the titular mystery. In the lower part, in half relief, lies the Cristo Yacente, his head inclined to the right, his eyes half open and the wound in his side visible. In the upper part is the brotherhood's coat of arms, with the cross potent, the crown of thorns and the instruments of the Passion. Around it runs the legend \"COFRADÍA DEL SANTO SEPULCRO · MOTRIL ·\". It hangs from a braided white silk cord.",
				"The brotherhood also awards an Honorary Brother medal to the people and institutions it wishes to honour. The first was presented on 12 October 1961 to the Minister of Housing, José María Martínez Sánchez-Arjona. Different from both is the Gold Medal of Motril, which the City Council awarded to the brotherhood in 2019.",
			],
		},
		standard: {
			title: "The insignia",
			paragraphs: [
				"The main corporate insignia is the \"bacalá\", embroidered in gold with the brotherhood's coat of arms at the bottom. It identifies the brotherhood as a Sacramental Brotherhood and is carried in the Good Friday procession, at Corpus Christi and in the procession of the Ears of Wheat.",
				"In the Santo Entierro, the book of rules leads the section of robed brothers of the Santo Sepulcro, escorted by staffs of office. In the section of Nuestra Señora de los Dolores the Immaculate Conception banner is carried, in white satin with a sky-blue cross, proclaiming the dogma of the Immaculate Conception of Mary.",
			],
		},
		belluga: {
			title: "The coat of arms of Cardinal Belluga",
			paragraphs: [
				"The arms of Cardinal Belluga, with the cross of Christ and the heart pierced by the seven sorrows of Mary, stood over the entrance arch of the old Chapel of the Dolores in the Iglesia Mayor. Since 2012 a reproduction of his coat of arms, in gilded silver, has been part of the jewels of Nuestra Señora de los Dolores, in memory of the great devotee of the Sorrows in Motril.",
			],
			link: "Cardinal Belluga",
		},
	},

	grupoJoven: {
		title: "Youth Group",
		meta: {
			title: `Youth Group${suffix}`,
			description: "The Youth Group of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores of Motril: who they are, María Santísima de la Caridad, the youth Holy Hour and how to join.",
			keywords: "youth group, young members, youth Holy Hour, María Santísima de la Caridad, Motril, brotherhood",
		},
		eyebrow: "Young members",
		lead: "The brotherhood's young members pray, learn and serve others alongside the older brothers and sisters.",
		who: {
			"title": "Who they are",
			"paragraphs": [
				"Young people have always been the driving force of the brotherhood. It was young members who, with some of the former founders, reorganised it on 30 June 1947; and it was young people again who led its recovery after the crisis of 1974, when the procession was even suspended.",
				"Today the Youth Group brings together the brotherhood's children and young people and works with the youth committee. They pray together, are formed in the faith and take part in all the brotherhood's services and events."
			]
		},
		caridad: {
			"title": "María Santísima de la Caridad",
			"text": "Since March 2024 the Youth Group has had its own titular image, María Santísima de la Caridad, by the Vélez-Málaga sculptor Israel Cornejo Sánchez and given by one of the brothers. Every year, in the days before Holy Week, the young people carry her in procession from the Iglesia Mayor: a penitential procession \"in miniature\", with its acolytes, its bearers and the children playing wooden clappers, accompanied by the youth groups of other Motril brotherhoods.",
			"link": "About María Santísima de la Caridad"
		},
		horaSanta: {
			"title": "Youth Holy Hour",
			"text": "Just before the monthly worship on the third Sunday, the Youth Group prepares and leads the youth Holy Hour: an hour of adoration before the exposed Blessed Sacrament, with readings, hymns, prayer and silence.",
			"link": "About the youth Holy Hour"
		},
		navidad: {
			title: "Christmas campaign for Jesús Abandonado",
			paragraphs: [
				"From Christmas 2027, and every year after that, the Youth Group will run a campaign for Jesús Abandonado, the charitable association Nuestra Señora de la Cabeza, which the brotherhood will support on the occasion of the 75th anniversary.",
			],
		},
		viernes: {
			"title": "In the Santo Entierro",
			"paragraphs": [
				"On Good Friday the children of the Youth Group open the procession behind the leading cross. They may wear the habit of either section, black habit and white cape or white habit and black cape, always with the red cord and without hood, and hand out holy cards of the titular images to the public as a keepsake of the procession. Their mothers accompany them in the lines. In recent years their number has kept growing."
			]
		},
		join: {
			"title": "How to join",
			"paragraphs": [
				"If you are young and would like to join the Youth Group, write to us: we will explain how to take part in its activities and how to become a member of the brotherhood."
			],
			"contactLink": "Write to the brotherhood",
			"memberLink": "Become a member"
		},
	},

	hazteHermano: {
		title: "Become a member",
		meta: {
			title: `Become a member${suffix}`,
			description: "How to become a member of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores of Motril: requirements, fee, application and data protection.",
			keywords: "become a member, join the brotherhood, fee, application, form, brotherhood, Motril",
		},
		eyebrow: "Joining the brotherhood",
		lead: "We invite you to join the brotherhood and share in its worship, formation and charity.",
		who: {
			title: "Who can join",
			paragraphs: [
				"Any member of the Catholic faithful who wishes to share the brotherhood's aims may apply to join: worship, formation, fellowship and charity. Brothers and sisters take part in the life and governance of the brotherhood without distinction.",
			],
			finesLink: "See the aims of the brotherhood",
			requirements: "Requirements",
			fee: "Fee",
		},
		apply: {
			title: "How to apply",
			paragraphs: ["Fill in the application form. If you prefer, you can ask for information or send your application by email."],
			button: "Open the application form",
			contactLink: "Apply by email (Contact)",
		},
		data: {
			title: "Data protection",
			text: "The data you provide will be handled in line with our privacy policy.",
			link: "Read the privacy policy",
		},
		missing: "admission requirements, membership fee (amount and frequency) and paper application form",
	},
};

export default translations;

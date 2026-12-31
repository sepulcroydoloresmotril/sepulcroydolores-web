import salvadorHuertasComunionSrc from "../assets/images/cofradia/sede-canonica/salvador-huertas-primera-comunion.jpg";
import destruccionInterior1Src from "../assets/images/cofradia/sede-canonica/destruccion-1938-interior-1.jpg";
import destruccionInterior2Src from "../assets/images/cofradia/sede-canonica/destruccion-1938-interior-2.jpg";
import fachadaNorteHistoricaSrc from "../assets/images/cofradia/sede-canonica/fachada-norte-capilla-sagrado-corazon.jpg";
import iglesiaExteriorHistoricoSrc from "../assets/images/cofradia/sede-canonica/iglesia-exterior-anterior-guerra-civil.jpg";
import altarMayorHistoricoSrc from "../assets/images/cofradia/sede-canonica/altar-mayor-anterior-guerra-civil.jpg";
import organoHistoricoSrc from "../assets/images/cofradia/sede-canonica/organo-historico.jpg";
import retabloNazarenoHistoricoSrc from "../assets/images/cofradia/sede-canonica/retablo-nazareno-historico.jpg";
import iglesiaInteriorArchivoSrc from "../assets/images/cofradia/sede-canonica/interior-archivo-alhambra.webp";
import iglesiaPlazaEspanaSrc from "../assets/images/cofradia/sede-canonica/iglesia-plaza-espana.webp";
import roblesEstevezSrc from "../assets/images/cofradia/hermanos-mayores/joaquin-robles-estevez.webp";
import valdiviesoGonzalezSrc from "../assets/images/cofradia/hermanos-mayores/fernando-valdivieso-gonzalez.webp";
import posadasEstevezSrc from "../assets/images/cofradia/hermanos-mayores/francisco-posadas-estevez.webp";
import blascoRojasSrc from "../assets/images/cofradia/hermanos-mayores/francisco-blasco-rojas.webp";
import valdiviesoAmateSrc from "../assets/images/cofradia/hermanos-mayores/juan-luis-valdivieso-amate.webp";
import ortegaMorenoSrc from "../assets/images/cofradia/hermanos-mayores/abraham-ortega-moreno.webp";
import jimenezArtilloFernandoSrc from "../assets/images/cofradia/hermanos-mayores/fernando-jimenez-artillo.webp";
import jimenezArtilloCarmenSrc from "../assets/images/cofradia/hermanos-mayores/maria-del-carmen-jimenez-artillo.webp";
import jeronimoMirandaSrc from "../assets/images/cofradia/hermanos-mayores/jose-joaquin-jeronimo-miranda.webp";
import correaGaleoteSrc from "../assets/images/cofradia/hermanos-mayores/david-correa-galeote.webp";
import type { ImageMetadata } from "astro";
import type { Localized } from "./types";

export interface ImageEntry {
	src: ImageMetadata;
	alt: Localized;
	caption: Localized;
	credit: string;
	/** Si es true, solo se muestra cuando SHOW_LXXV_ANIVERSARIO=true. */
	lxxv?: boolean;
	/**
	 * Encuadre al recortarla en tarjetas (object-position): "top", "center", "bottom" o un valor
	 * CSS como "center 25%". Por defecto, centrada. Una tarjeta puede sobrescribirlo con `position`.
	 */
	focus?: string;
	/** "contain": en tarjetas se muestra entera, sin recortar (dibujos, documentos). */
	fit?: "cover" | "contain";
	/**
	 * Fecha del pie en el tema Rompedor ("1952-04-01", "1935", "1935c", "1931-1936"). Por defecto sale del
	 * nombre del archivo; `false` la quita (logotipos, carteles o nombres con un año que no es el de la foto).
	 */
	date?: string | false;
}

import dolorosaAntiguaAltar1930Src from "../assets/images/historia/archivo/1930c_ntra-sra-dolores-antigua-desaparecida-1936.webp";
import dolorosaAntiguaCandeleriaSrc from "../assets/images/historia/archivo/1931-1936_antigua-dolorosa-altar.webp";
import retabloAntiguaVirgen1935Src from "../assets/images/historia/archivo/1935c_retablo-antigua-virgen-dolores.webp";
import salidaProcesional1935Src from "../assets/images/historia/archivo/1935_salida-procesional-cofradia.webp";
import pasoVirgen1935Src from "../assets/images/historia/archivo/1935_paso-virgen-dolores.webp";
import primeraSalidaYacente1948Src from "../assets/images/historia/archivo/1948_primera-salida-nuevo-yacente-y-paso.webp";
import altarBendicionDolorosa1952Src from "../assets/images/historia/escultores/1952-04-01_altar-bendicion-dolorosa-illanes.webp";
import altarCultos1952Src from "../assets/images/historia/archivo/1952_altar-de-cultos.webp";
import dolorosaIllanesPrimeraSalida1952Src from "../assets/images/historia/escultores/1952-04-11_dolorosa-illanes-primera-salida.webp";
import primeraSalidaDolorosa1952Src from "../assets/images/historia/escultores/1952_primera-salida-dolorosa-illanes.webp";
import pasoVirgen1957Src from "../assets/images/historia/archivo/1957_paso-virgen-dolores.webp";
import pasoSepulcro1959Src from "../assets/images/historia/archivo/1959_paso-santo-sepulcro.webp";
import medallaHermanoHonor1961Src from "../assets/images/historia/archivo/1961_medalla-hermano-honor-ministro-martinez-sanchez-arjona.webp";
import pasoVirgen1982Src from "../assets/images/historia/archivo/1982_paso-virgen-dolores.webp";
import pasoSepulcroUrna1983Src from "../assets/images/historia/archivo/1983_paso-santo-sepulcro-nueva-urna.webp";
import pasoSepulcro2006Src from "../assets/images/historia/archivo/2006_paso-santo-sepulcro.webp";
import pasoVirgen2006Src from "../assets/images/historia/archivo/2006_paso-virgen-dolores.webp";
import partituraReinaEncarnacionSrc from "../assets/images/patrimonio/musical/2005_partitura-reina-encarnacion-caton.webp";
import partituraTusDolorosasSrc from "../assets/images/patrimonio/musical/2024_partitura-tus-dolorosas-lagrimas-iglesias.webp";
import yacenteUrna2009Src from "../assets/images/titulares/cristo-yacente/2009_yacente-en-urna.webp";
import yacenteRestaurado2009Src from "../assets/images/titulares/cristo-yacente/2009_yacente-restaurado.webp";
import lapidaBellugaSrc from "../assets/images/historia/belluga/lapidaBelluga.webp";
import lapidaBellugaEscudoSrc from "../assets/images/historia/belluga/lapidaBellugaEscudo.webp";
import altarCorpus2026Src from "../assets/images/cultos/corpus-christi/altarCorpus2026.webp";
import altarCorpus2026NocheSrc from "../assets/images/cultos/corpus-christi/altarCorpus2026Noche.webp";
import altarCorpus2026DetalleSrc from "../assets/images/cultos/corpus-christi/altarCorpus2026Detalle.webp";
import corpusMisaSrc from "../assets/images/cultos/corpus-christi/corpusMisa.webp";
import corpusEntradaSrc from "../assets/images/cultos/corpus-christi/corpusEntrada.webp";
import corpusEntradaDetalleSrc from "../assets/images/cultos/corpus-christi/corpusEntradaDetalle.webp";
import cultosMensualesSrc from "../assets/images/cultos/tercer-domingo/cultosMensuales.webp";
import claustral2026JovenesSrc from "../assets/images/cultos/corpus-christi/claustral2026Jovenes.webp";
import claustral2026AltarSrc from "../assets/images/cultos/corpus-christi/claustral2026Altar.webp";
import claustral2026CustodiaSrc from "../assets/images/cultos/corpus-christi/claustral2026Custodia.webp";
import horaSantaVelasSrc from "../assets/images/cultos/tercer-domingo/horaSantaVelas.webp";
import horaSantaCustodiaSrc from "../assets/images/cultos/tercer-domingo/horaSantaCustodia.webp";
import triduo2026AltarSrc from "../assets/images/cultos/cuaresma/triduo2026Altar.webp";
import triduo2026CristoSrc from "../assets/images/cultos/cuaresma/triduo2026Cristo.webp";
import triduo2026Src from "../assets/images/cultos/cuaresma/triduo2026.webp";
import viaCrucis2026Src from "../assets/images/cultos/cuaresma/viaCrucis2026.webp";
import horaSantaCuaresmaSrc from "../assets/images/cultos/tercer-domingo/horaSantaCuaresma.webp";
import horaSantaRetabloSrc from "../assets/images/cultos/tercer-domingo/horaSantaRetablo.webp";
import triduo2026CenitalSrc from "../assets/images/cultos/cuaresma/triduo2026Cenital.webp";
import stabat2026RostroSrc from "../assets/images/cultos/stabat-mater/stabat2026Rostro.webp";
import stabat2026CartelSrc from "../assets/images/cultos/stabat-mater/stabat2026Cartel.webp";
import stabat2026OdyseeSrc from "../assets/images/cultos/stabat-mater/stabat2026Odysee.webp";
import stabat2018ConciertoSrc from "../assets/images/cultos/stabat-mater/stabat2018Concierto.webp";
import stabat2026NaveSrc from "../assets/images/cultos/stabat-mater/stabat2026Nave.webp";
import stabat2026AndasSrc from "../assets/images/cultos/stabat-mater/stabat2026Andas.webp";
import viaCrucis2026CalleSrc from "../assets/images/cultos/cuaresma/viaCrucis2026Calle.webp";
import viaCrucis2026DetalleSrc from "../assets/images/cultos/cuaresma/viaCrucis2026Detalle.webp";
import viaCrucis2026SalidaSrc from "../assets/images/cultos/cuaresma/viaCrucis2026Salida.webp";
import viaCrucis2026AcolitosSrc from "../assets/images/cultos/cuaresma/viaCrucis2026Acolitos.webp";
import cartel2026Src from "../assets/images/santo-entierro/carteles/cartel2026.webp";
import cartel2026PresentacionSrc from "../assets/images/santo-entierro/carteles/cartel2026Presentacion.webp";
import cartel2026FotografiaSrc from "../assets/images/santo-entierro/carteles/cartel2026Fotografia.webp";
import cartel2026CuadroSrc from "../assets/images/santo-entierro/carteles/cartel2026Cuadro.webp";
import dolores15AltarSrc from "../assets/images/cultos/dolores-septiembre/dolores15AltarV2.webp";
import dolores15PerfilSrc from "../assets/images/cultos/dolores-septiembre/dolores15Perfil.webp";
import dolores15RostroSrc from "../assets/images/cultos/dolores-septiembre/dolores15RostroV2.webp";
import dolores15InciensoSrc from "../assets/images/cultos/dolores-septiembre/dolores15InciensoV2.webp";
import dolores15BesamanosSrc from "../assets/images/cultos/dolores-septiembre/dolores15BesamanosV2.webp";
import espigas2026AdoracionSrc from "../assets/images/cultos/corpus-christi/espigas2026Adoracion.webp";
import espigas2026SalidaSrc from "../assets/images/cultos/corpus-christi/espigas2026Salida.webp";
import espigas2026BacalaSrc from "../assets/images/cultos/corpus-christi/espigas2026Bacala.webp";
import espigas2026ErmitaSrc from "../assets/images/cultos/corpus-christi/espigas2026Ermita.webp";
import espigas2026CustodiaSrc from "../assets/images/cultos/corpus-christi/espigas2026Custodia.webp";
import espigas2026RegresoSrc from "../assets/images/cultos/corpus-christi/espigas2026Regreso.webp";
import claustral2026Src from "../assets/images/cultos/corpus-christi/claustral2026.webp";
import cruzCofradiaSrc from "../assets/images/identidad/cruz-cofradia.webp";
import logoColorSrc from "../assets/images/identidad/logoColor.webp";
import logoColorOscuroSrc from "../assets/images/identidad/logoColorOscuro.webp";
import logoUnaTintaSrc from "../assets/images/identidad/logoUnaTinta.webp";
import logoContornoSrc from "../assets/images/identidad/logoContorno.webp";
import logoLeyendaSrc from "../assets/images/identidad/logoLeyenda.webp";
import logoHorizontalSrc from "../assets/images/identidad/logoHorizontal.webp";
import yacenteEstudio1Src from "../assets/images/titulares/cristo-yacente/yacenteEstudio1.webp";
import yacenteEstudio2Src from "../assets/images/titulares/cristo-yacente/yacenteEstudio2.webp";
import yacenteEstudio3Src from "../assets/images/titulares/cristo-yacente/yacenteEstudio3.webp";
import yacenteEstudio4Src from "../assets/images/titulares/cristo-yacente/yacenteEstudio4.webp";
import yacenteAntiguo1Src from "../assets/images/historia/archivo/yacenteAntiguo1.webp";
import yacenteFotografiaAntiguaSrc from "../assets/images/historia/archivo/yacente-fotografia-antigua.webp";
import yacenteViaCrucisSrc from "../assets/images/titulares/cristo-yacente/yacenteViaCrucis.webp";
import yacenteRx1Src from "../assets/images/titulares/cristo-yacente/restauracion/yacenteRx1.webp";
import yacenteRx2Src from "../assets/images/titulares/cristo-yacente/restauracion/yacenteRx2.webp";
import yacenteRx3Src from "../assets/images/titulares/cristo-yacente/restauracion/yacenteRx3.webp";
import doloresEstudio1Src from "../assets/images/titulares/virgen-dolores/doloresEstudio1.webp";
import doloresEstudio2Src from "../assets/images/titulares/virgen-dolores/doloresEstudio2.webp";
import doloresEstudio3Src from "../assets/images/titulares/virgen-dolores/doloresEstudio3.webp";
import doloresEstudio4Src from "../assets/images/titulares/virgen-dolores/doloresEstudio4.webp";
import doloresSalidaSrc from "../assets/images/titulares/virgen-dolores/doloresSalida.webp";
import doloresRetabloSrc from "../assets/images/titulares/virgen-dolores/doloresRetablo.webp";
import doloresAltarAntiguoSrc from "../assets/images/historia/archivo/doloresAltarAntiguo.webp";
import perezReinaSrc from "../assets/images/historia/escultores/perezReina.webp";
import salidaVirgen1935Src from "../assets/images/historia/archivo/salidaVirgen1935.webp";
import salidaCristo1935Src from "../assets/images/historia/archivo/salidaCristo1935.webp";
import grupo1948Src from "../assets/images/historia/archivo/grupo1948.webp";
import escoltaRomana1950Src from "../assets/images/historia/archivo/escoltaRomana1950.webp";
import urna1957Src from "../assets/images/historia/archivo/urna1957.webp";
import grupo1958Src from "../assets/images/historia/archivo/grupo1958.webp";
import trono1959Src from "../assets/images/historia/archivo/trono1959.webp";
import guardiaCivil1959Src from "../assets/images/historia/archivo/guardiaCivil1959.webp";
import escarapela1980Src from "../assets/images/historia/archivo/escarapela1980.webp";
import viernesSanto1982Src from "../assets/images/historia/archivo/viernesSanto1982.webp";
import dolores1985Src from "../assets/images/historia/archivo/dolores1985.webp";
import corpus1985Src from "../assets/images/cultos/corpus-christi/corpus1985.webp";
import capilla2005Src from "../assets/images/cofradia/sede-canonica/capilla2005.webp";
import placa2010Src from "../assets/images/historia/archivo/placa2010.webp";
import viernesSanto2010Src from "../assets/images/historia/archivo/viernesSanto2010.webp";
import urnaDetalleSrc from "../assets/images/patrimonio/pasos/urnaDetalle.webp";
import urnaNocheSrc from "../assets/images/patrimonio/pasos/urnaNoche.webp";
import urnaPlataSrc from "../assets/images/patrimonio/pasos/urnaPlata.webp";
import alzada2010Src from "../assets/images/patrimonio/pasos/alzada2010.webp";
import palioPuertaSrc from "../assets/images/patrimonio/pasos/palioPuerta.webp";
import palioNocheSrc from "../assets/images/patrimonio/pasos/palioNoche.webp";
import pasosInteriorSrc from "../assets/images/patrimonio/pasos/pasosInterior.webp";
import portadoresSrc from "../assets/images/patrimonio/pasos/portadores.webp";
import palio1989Src from "../assets/images/historia/archivo/palio1989.webp";
import retabloUrnaAntiguoSrc from "../assets/images/patrimonio/retablos/retabloUrnaAntiguo.webp";
import bocetoCapillaSrc from "../assets/images/cofradia/sede-canonica/bocetoCapilla.webp";
import obraCapillaSrc from "../assets/images/cofradia/sede-canonica/obraCapilla.webp";
import rubinoHerreraSrc from "../assets/images/historia/escultores/rubinoHerrera.webp";
import charla2024aSrc from "../assets/images/actualidad/conferencias/charla2024a.webp";
import charla2024bSrc from "../assets/images/actualidad/conferencias/charla2024b.webp";
import custodiaEstudioSrc from "../assets/images/titulares/santisimo-sacramento/custodiaEstudio.webp";
import custodiaDetalleSrc from "../assets/images/titulares/santisimo-sacramento/custodiaDetalle.webp";
import custodiaTronoSrc from "../assets/images/titulares/santisimo-sacramento/custodiaTrono.webp";
import caridadAltarSrc from "../assets/images/titulares/caridad/caridadAltar.webp";
import caridadBustoSrc from "../assets/images/titulares/caridad/caridadBusto.webp";
import caridadPerfilSrc from "../assets/images/titulares/caridad/caridadPerfil.webp";
import caridadRostroSrc from "../assets/images/titulares/caridad/caridadRostro.webp";
import caridadProcesion2026Src from "../assets/images/titulares/caridad/caridadProcesion2026.webp";
import corpus2019Src from "../assets/images/cultos/corpus-christi/corpus2019.webp";
import custodiaAdoracionSrc from "../assets/images/titulares/santisimo-sacramento/custodiaAdoracion.webp";
import escudoCofradiaSrc from "../assets/images/identidad/escudo-cofradia.webp";
import yacenteRestauracion01Src from "../assets/images/titulares/cristo-yacente/restauracion/2009_yacente-restauracion-01.webp";
import yacenteRestauracion02Src from "../assets/images/titulares/cristo-yacente/restauracion/2009_yacente-restauracion-02.webp";
import yacenteRestauracion03Src from "../assets/images/titulares/cristo-yacente/restauracion/2009_yacente-restauracion-03.webp";
import yacenteRestauracion05Src from "../assets/images/titulares/cristo-yacente/restauracion/2009_yacente-restauracion-05.webp";
import yacenteRestauracion07Src from "../assets/images/titulares/cristo-yacente/restauracion/2009_yacente-restauracion-07.webp";
import yacenteRestauracion08Src from "../assets/images/titulares/cristo-yacente/restauracion/2009_yacente-restauracion-08.webp";
import logoLxxvSrc from "../assets/images/identidad/logo-lxxv-aniversario-2027.webp";
import retratoSanchezMesaSrc from "../assets/images/historia/escultores/retrato-domingo-sanchez-mesa.webp";
import retratoIsraelCornejoSrc from "../assets/images/historia/escultores/retrato-israel-cornejo.webp";
import illanesTrabajando1930Src from "../assets/images/historia/escultores/1930c_antonio-illanes-trabajando.webp";
import dibujoCapillaDolores1929Src from "../assets/images/cofradia/sede-canonica/1929_capilla-dolores-dibujo-garrido.webp";
import capillaDoloresInteriorSrc from "../assets/images/historia/belluga/capilla-dolores-belluga-interior-antes-1936.webp";
import capillaDoloresLienzoMaterSrc from "../assets/images/historia/belluga/capilla-dolores-belluga-lienzo-mater-dolorosa.webp";
import capillaDoloresReconstruccionSrc from "../assets/images/cofradia/sede-canonica/capilla-dolores-reconstruccion-iconografica.webp";
import iglesiaMayorExteriorAntes1938Src from "../assets/images/cofradia/sede-canonica/1930c_iglesia-mayor-exterior-antes-1938.webp";
import iglesiaMayorLinterna1930Src from "../assets/images/historia/belluga/1930c_iglesia-mayor-linterna-capilla-dolores-belluga.webp";
import planoPrimeraIglesiaMayorSrc from "../assets/images/cofradia/sede-canonica/siglo-xvii_plano-iglesia-mayor.webp";
import interiorIglesiaMayor1960Src from "../assets/images/cofradia/sede-canonica/1960c_iglesia-mayor-interior-retablo.webp";
import anunciacionArangoSrc from "../assets/images/cofradia/sede-canonica/anunciacion-arango-1816.webp";
import iglesiaMayorNaveActualSrc from "../assets/images/cofradia/sede-canonica/actual_iglesia-mayor-nave-crucero.webp";
import iglesiaMayorAltarMayorActualSrc from "../assets/images/cofradia/sede-canonica/actual_iglesia-mayor-altar-mayor.webp";
import iglesiaMayorPlazaArmasSrc from "../assets/images/cofradia/sede-canonica/actual_iglesia-mayor-plaza-armas.webp";
import iglesiaMayorMatacanesSrc from "../assets/images/cofradia/sede-canonica/actual_iglesia-mayor-matacanes.webp";
import iglesiaMayorPanelFortalezaSrc from "../assets/images/cofradia/sede-canonica/iglesia-mayor-panel-fortaleza.webp";
import plantaIglesiaMayor1937Src from "../assets/images/cofradia/sede-canonica/1937_planta-iglesia-mayor.webp";
import iglesiaTrasExplosion1938Src from "../assets/images/cofradia/sede-canonica/1938_iglesia-tras-explosion-polvorin-capilla.webp";
import crucero1938Src from "../assets/images/cofradia/sede-canonica/1938_crucero-tras-explosion.webp";
import causaGeneralPerdidasSrc from "../assets/images/cofradia/sede-canonica/posguerra_causa-general-motril-perdidas.webp";
import iglesiaMayorExteriorSrc from "../assets/images/cofradia/sede-canonica/actual_iglesia-mayor-exterior.webp";
import iglesiaMayorExterior2025Src from "../assets/images/cofradia/sede-canonica/actual_iglesia-mayor-exterior-2025.webp";
import grabadoBellugaSrc from "../assets/images/historia/belluga/1740c_grabado-belluga-sorello.webp";
import retratoBelluga1762Src from "../assets/images/historia/belluga/1762_retrato-belluga-pedemonte.webp";
import escudoBellugaSrc from "../assets/images/historia/belluga/escudo-cardenal-belluga.webp";
import laudatioGaleotti1743Src from "../assets/images/historia/belluga/1743_laudatio-funebris-galeotti-roma.webp";
import oracionFunebreBelluga1743Src from "../assets/images/historia/belluga/1743_oracion-funebre-belluga-victoria-motril.webp";
import sermonExequiasBelluga1743Src from "../assets/images/historia/belluga/1743_sermon-exequias-belluga-capilla-dolores-motril.webp";
import monumentoBellugaSrc from "../assets/images/historia/belluga/actual_monumento-cardenal-belluga-motril.webp";
import oracionFunebreMurcia1743Src from "../assets/images/historia/belluga/1743_oracion-funebre-belluga-molero-murcia.webp";
import tumuloBelluga1743Src from "../assets/images/historia/belluga/2011_recreacion-tumulo-exequias-belluga-capilla-dolores-motril.webp";
import planoFundacionesMotrilSrc from "../assets/images/historia/belluga/siglo-xviii_plano-fundaciones-belluga-motril.webp";
import planoFundacionesSeminarioSrc from "../assets/images/historia/belluga/siglo-xviii_plano-fundaciones-belluga-seminario-san-jose.webp";
import planoFundacionesColegioSrc from "../assets/images/historia/belluga/siglo-xviii_plano-fundaciones-belluga-colegio-san-luis-gonzaga.webp";
import planoFundacionesMesonSrc from "../assets/images/historia/belluga/siglo-xviii_plano-fundaciones-belluga-meson-almacen-azucar.webp";
import retratoEscolanoSrc from "../assets/images/historia/escolano/retrato-arzobispo-diego-escolano.webp";
import escudoEscolanoSrc from "../assets/images/historia/escolano/escudo-arzobispo-diego-escolano.svg";
import exordioEscolanoPortada1671Src from "../assets/images/historia/escolano/1671_exordio-escolano-portada.webp";
import exordioEscolanoF85vSrc from "../assets/images/historia/escolano/1671_exordio-escolano-f85v-motril.webp";
import exordioEscolanoF117rSrc from "../assets/images/historia/escolano/1671_exordio-escolano-f117r-motril.webp";
import revistaAlmeria1912Src from "../assets/images/historia/archivo/1912_revista-almeria-letran-cofradia-1740.webp";

/** Registro de imágenes. Usa la clave en <Figure image="..."> o como heroImage. */
export const images = {
	dolorosaAntiguaAltar1930: {
		src: dolorosaAntiguaAltar1930Src,
		alt: { es: "Nuestra Señora de la Soledad en su altar de la Iglesia Mayor", en: "Nuestra Señora de la Soledad on her altar in the Iglesia Mayor" },
		caption: { es: "Nuestra Señora de la Soledad en su altar de la Iglesia Mayor, hacia 1930. La cofradía la sacaba el Viernes Santo como su Dolorosa. Desapareció en 1936.", en: "Nuestra Señora de la Soledad on her altar in the Iglesia Mayor, around 1930. The brotherhood carried her on Good Friday as its Sorrowful Virgin. She was lost in 1936." },
		credit: "Archivo de la Cofradía",
	},
	dolorosaAntiguaCandeleria: {
		src: dolorosaAntiguaCandeleriaSrc,
		alt: { es: "Antigua dolorosa en su altar con candelería", en: "The former Sorrowful Virgin on her altar with candles" },
		caption: { es: "Antigua dolorosa venerada por la cofradía entre 1931 y 1936, en su altar con candelería.", en: "The former Sorrowful Virgin venerated by the brotherhood between 1931 and 1936, on her altar with candles." },
		credit: "Archivo de la Cofradía",
	},
	retabloAntiguaVirgen1935: {
		src: retabloAntiguaVirgen1935Src,
		alt: { es: "Altar de Nuestra Señora de la Soledad en la Iglesia Mayor", en: "Altar of Nuestra Señora de la Soledad in the Iglesia Mayor" },
		caption: { es: "Altar de Nuestra Señora de la Soledad en la Iglesia Mayor, hacia 1935. La cofradía procesionaba esta imagen el Viernes Santo como Nuestra Señora de los Dolores.", en: "Altar of Nuestra Señora de la Soledad in the Iglesia Mayor, around 1935. The brotherhood carried this image on Good Friday as Nuestra Señora de los Dolores." },
		credit: "Archivo de la Cofradía",
	},
	salidaProcesional1935: {
		src: salidaProcesional1935Src,
		alt: { es: "Salida procesional nocturna de la cofradía con mucho público", en: "Night-time procession of the brotherhood leaving the church, with a large crowd" },
		caption: { es: "Salida procesional nocturna de la cofradía, 1935.", en: "Night-time procession of the brotherhood, 1935." },
		credit: "Archivo de la Cofradía",
	},
	pasoVirgen1935: {
		src: pasoVirgen1935Src,
		alt: { es: "Paso de palio de la Virgen de los Dolores antes de la guerra", en: "Canopied float of the Virgin of Sorrows before the Civil War" },
		caption: { es: "Paso de palio de la Virgen de los Dolores antes de la guerra, 1935.", en: "Canopied float of the Virgin of Sorrows before the Civil War, 1935." },
		credit: "Archivo de la Cofradía",
	},
	primeraSalidaYacente1948: {
		src: primeraSalidaYacente1948Src,
		alt: { es: "Primera salida del nuevo Cristo Yacente de Sánchez Mesa en su urna", en: "First procession of the new Cristo Yacente by Sánchez Mesa in its urn" },
		caption: { es: "Primera salida del nuevo Cristo Yacente, obra de Domingo Sánchez Mesa, en su urna, 1948.", en: "First procession of the new Cristo Yacente, by Domingo Sánchez Mesa, in its urn, 1948." },
		credit: "Archivo de la Cofradía",
	},
	altarBendicionDolorosa1952: {
		src: altarBendicionDolorosa1952Src,
		focus: "center 25%",
		alt: { es: "Altar de cultos de la bendición de la Dolorosa de Illanes, con el Yacente a sus pies", en: "Altar for the blessing of Illanes's Dolorosa, with the Cristo Yacente at her feet" },
		caption: { es: "Altar de cultos de la bendición de Nuestra Señora de los Dolores, el 1 de abril de 1952, con el Cristo Yacente a sus pies.", en: "Altar for the blessing of Nuestra Señora de los Dolores, 1 April 1952, with the Cristo Yacente at her feet." },
		credit: "Archivo de la Cofradía",
	},
	altarCultos1952: {
		src: altarCultos1952Src,
		alt: { es: "Altar de cultos de 1952", en: "Altar of the 1952 services" },
		caption: { es: "Altar de cultos de 1952, otra toma de la bendición de la Dolorosa.", en: "Altar of the 1952 services, another view of the blessing of the Dolorosa." },
		credit: "Archivo de la Cofradía",
	},
	dolorosaIllanesPrimeraSalida1952: {
		src: dolorosaIllanesPrimeraSalida1952Src,
		focus: "center 25%",
		alt: { es: "Primer plano de la Dolorosa de Illanes con corona de estrellas el día de su primera salida", en: "Close-up of Illanes's Dolorosa with a crown of stars on the day of her first procession" },
		caption: { es: "Nuestra Señora de los Dolores, obra de Antonio Illanes, el 11 de abril de 1952, día de su primera salida.", en: "Nuestra Señora de los Dolores, by Antonio Illanes, on 11 April 1952, the day of her first procession." },
		credit: "Archivo de la Cofradía",
	},
	primeraSalidaDolorosa1952: {
		src: primeraSalidaDolorosa1952Src,
		focus: "center 25%",
		alt: { es: "Primera salida de la nueva Dolorosa bajo palio", en: "First procession of the new Dolorosa under her canopy" },
		caption: { es: "Primera salida de la nueva Dolorosa bajo palio, 1952.", en: "First procession of the new Dolorosa under her canopy, 1952." },
		credit: "Archivo de la Cofradía",
	},
	pasoVirgen1957: {
		src: pasoVirgen1957Src,
		alt: { es: "Paso de palio de la Virgen de los Dolores en 1957", en: "Canopied float of the Virgin of Sorrows in 1957" },
		caption: { es: "Paso de palio de la Virgen, 1957.", en: "Canopied float of the Virgin, 1957." },
		credit: "Archivo de la Cofradía",
	},
	pasoSepulcro1959: {
		src: pasoSepulcro1959Src,
		alt: { es: "Paso del Santo Sepulcro con cofrades y autoridades", en: "Float of the Santo Sepulcro with brothers and authorities" },
		caption: { es: "Paso del Santo Sepulcro con cofrades y autoridades, 1959.", en: "Float of the Santo Sepulcro with brothers and authorities, 1959." },
		credit: "Archivo de la Cofradía",
	},
	medallaHermanoHonor1961: {
		src: medallaHermanoHonor1961Src,
		alt: { es: "Entrega de la medalla de Hermano de Honor al ministro José María Martínez Sánchez-Arjona", en: "Presentation of the Honorary Brother medal to the minister José María Martínez Sánchez-Arjona" },
		caption: { es: "Entrega de la primera medalla de Hermano de Honor al ministro de la Vivienda, José María Martínez Sánchez-Arjona, 1961.", en: "Presentation of the first Honorary Brother medal to the Minister of Housing, José María Martínez Sánchez-Arjona, 1961." },
		credit: "Archivo de la Cofradía",
	},
	pasoVirgen1982: {
		src: pasoVirgen1982Src,
		alt: { es: "Paso de palio de la Virgen de los Dolores en 1982", en: "Canopied float of the Virgin of Sorrows in 1982" },
		caption: { es: "Paso de palio de la Virgen, 1982.", en: "Canopied float of the Virgin, 1982." },
		credit: "Archivo de la Cofradía",
	},
	pasoSepulcroUrna1983: {
		src: pasoSepulcroUrna1983Src,
		alt: { es: "Paso del Santo Sepulcro con la urna nueva", en: "Float of the Santo Sepulcro with its new urn" },
		caption: { es: "Paso del Santo Sepulcro con la urna nueva, estrenada en 1983 (taller de Rafael Moreno).", en: "Float of the Santo Sepulcro with the new urn, first used in 1983 (workshop of Rafael Moreno)." },
		credit: "Archivo de la Cofradía",
	},
	pasoSepulcro2006: {
		src: pasoSepulcro2006Src,
		alt: { es: "Paso del Santo Sepulcro de noche, con faroles", en: "Float of the Santo Sepulcro at night, with lanterns" },
		caption: { es: "Paso del Santo Sepulcro de noche, con faroles, 2006.", en: "Float of the Santo Sepulcro at night, with lanterns, 2006." },
		credit: "Archivo de la Cofradía",
	},
	pasoVirgen2006: {
		src: pasoVirgen2006Src,
		focus: "center 25%",
		alt: { es: "Paso de palio de la Virgen de noche", en: "Canopied float of the Virgin at night" },
		caption: { es: "Paso de palio de la Virgen de noche, 2006.", en: "Canopied float of the Virgin at night, 2006." },
		credit: "Archivo de la Cofradía",
	},
	yacenteUrna2009: {
		src: yacenteUrna2009Src,
		focus: "center 25%",
		alt: { es: "El Santo Sepulcro en su urna procesional", en: "The Santo Sepulcro in its processional urn" },
		caption: { es: "El Santo Sepulcro en su urna procesional.", en: "The Santo Sepulcro in its processional urn." },
		credit: "Fotografía: A. Ortega Moreno, J. J. Fijo León y A. Fernández García / Cofradía",
	},
	yacenteRestaurado2009: {
		src: yacenteRestaurado2009Src,
		alt: { es: "El Cristo Yacente restaurado, expuesto en una capilla de Sevilla", en: "The restored Cristo Yacente, on display in a chapel in Seville" },
		caption: { es: "El Cristo Yacente tras su restauración, expuesto en la capilla de la Quinta Angustia de la Magdalena de Sevilla, 21 de marzo de 2009.", en: "The Cristo Yacente after its restoration, on display in the Quinta Angustia chapel of the Magdalena church in Seville, 21 March 2009." },
		credit: "Fotografía: A. Ortega Moreno, J. J. Fijo León y A. Fernández García / Cofradía",
	},
	escudoCofradia: {
		src: escudoCofradiaSrc,
		alt: { es: "Escudo de la cofradía: cruz potenzada roja sobre la corona de espinas, la escalera y la lanza", en: "Coat of arms of the brotherhood: red cross potent over the crown of thorns, the ladder and the lance" },
		caption: { es: "Escudo de la Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores.", en: "Coat of arms of the Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores." },
		credit: "Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores",
	},
	yacenteRestauracion01: {
		src: yacenteRestauracion01Src,
		alt: { es: "Detalle del torso y el hombro del Cristo Yacente con papel de seda durante la fijación de la policromía", en: "Detail of the torso and shoulder of the Cristo Yacente with tissue paper during the consolidation of the polychromy" },
		caption: { es: "Fijación de la policromía con papel de seda, 2008-2009.", en: "Consolidation of the polychromy with tissue paper, 2008-2009." },
		credit: "Fotografía: A. Ortega Moreno, J. J. Fijo León y A. Fernández García / Cofradía",
	},
	yacenteRestauracion02: {
		src: yacenteRestauracion02Src,
		alt: { es: "Detalle del brazo del Cristo Yacente protegido con papel de seda", en: "Detail of the arm of the Cristo Yacente protected with tissue paper" },
		caption: { es: "El brazo, protegido durante la fijación de los estratos.", en: "The arm, protected during the consolidation of the layers." },
		credit: "Fotografía: A. Ortega Moreno, J. J. Fijo León y A. Fernández García / Cofradía",
	},
	yacenteRestauracion03: {
		src: yacenteRestauracion03Src,
		alt: { es: "Detalle del torso del Cristo Yacente durante el tratamiento de la superficie", en: "Detail of the torso of the Cristo Yacente during surface treatment" },
		caption: { es: "Tratamiento de la superficie policromada.", en: "Treatment of the polychrome surface." },
		credit: "Fotografía: A. Ortega Moreno, J. J. Fijo León y A. Fernández García / Cofradía",
	},
	yacenteRestauracion05: {
		src: yacenteRestauracion05Src,
		focus: "center 72%",
		alt: { es: "Vista general del Cristo Yacente restaurado, expuesto en Sevilla", en: "General view of the restored Cristo Yacente, on display in Seville" },
		caption: { es: "Presentación del Cristo restaurado en la capilla de la Quinta Angustia de la Magdalena de Sevilla, 21 de marzo de 2009.", en: "Presentation of the restored Christ in the Quinta Angustia chapel of the Magdalena church in Seville, 21 March 2009." },
		credit: "Fotografía: A. Ortega Moreno, J. J. Fijo León y A. Fernández García / Cofradía",
	},
	yacenteRestauracion07: {
		src: yacenteRestauracion07Src,
		alt: { es: "Vista lateral del Cristo Yacente restaurado", en: "Side view of the restored Cristo Yacente" },
		caption: { es: "Vista lateral tras la restauración, Sevilla, 2009.", en: "Side view after the restoration, Seville, 2009." },
		credit: "Fotografía: A. Ortega Moreno, J. J. Fijo León y A. Fernández García / Cofradía",
	},
	yacenteRestauracion08: {
		src: yacenteRestauracion08Src,
		alt: { es: "El Cristo Yacente restaurado visto desde los pies", en: "The restored Cristo Yacente seen from the feet" },
		caption: { es: "El Cristo restaurado visto desde los pies, ante el retablo de la Quinta Angustia de Sevilla, 2009.", en: "The restored Christ seen from the feet, before the Quinta Angustia altarpiece in Seville, 2009." },
		credit: "Fotografía: A. Ortega Moreno, J. J. Fijo León y A. Fernández García / Cofradía",
	},
	logoColor: {
		src: logoColorSrc,
		alt: { es: "Símbolo de la cofradía a color", en: "The brotherhood's symbol in colour" },
		caption: { es: "Símbolo de la cofradía en su versión principal a color.", en: "The brotherhood's symbol, main colour version." },
		credit: "Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores",
	},
	logoColorOscuro: {
		src: logoColorOscuroSrc,
		alt: { es: "Símbolo de la cofradía a color sobre fondo oscuro", en: "The brotherhood's symbol in colour on a dark background" },
		caption: { es: "Símbolo de la cofradía a color, en su versión sobre fondo oscuro.", en: "The brotherhood's symbol in colour, dark-background version." },
		credit: "Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores",
	},
	logoUnaTinta: {
		src: logoUnaTintaSrc,
		alt: { es: "Símbolo de la cofradía en negro", en: "The brotherhood's symbol in black" },
		caption: { es: "Versión a una tinta.", en: "Single-colour version." },
		credit: "Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores",
	},
	logoContorno: {
		src: logoContornoSrc,
		alt: { es: "Símbolo de la cofradía en contorno", en: "Outline version of the brotherhood's symbol" },
		caption: { es: "Versión en contorno.", en: "Outline version." },
		credit: "Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores",
	},
	logoLeyenda: {
		src: logoLeyendaSrc,
		alt: { es: "Símbolo de la cofradía con leyenda circular", en: "The brotherhood's symbol with circular legend" },
		caption: { es: "Símbolo con la leyenda \"Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores\".", en: "Symbol with the legend \"Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores\"." },
		credit: "Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores",
	},
	logoHorizontal: {
		src: logoHorizontalSrc,
		alt: { es: "Logotipo horizontal de la cofradía", en: "Horizontal logo of the brotherhood" },
		caption: { es: "Versión horizontal, con el símbolo y el nombre de la cofradía.", en: "Horizontal version, with the symbol and the brotherhood's name." },
		credit: "Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores",
	},
	yacenteEstudio1: {
		src: yacenteEstudio1Src,
		focus: "center 25%",
		alt: { es: "Rostro del Cristo Yacente con potencias", en: "Face of the Cristo Yacente with rays" },
		caption: { es: "El Cristo Yacente de Domingo Sánchez Mesa.", en: "The Cristo Yacente by Domingo Sánchez Mesa." },
		credit: "Archivo de la Cofradía",
	},
	yacenteEstudio2: {
		src: yacenteEstudio2Src,
		alt: { es: "Rostro del Cristo Yacente, de perfil", en: "Face of the Cristo Yacente in profile" },
		caption: { es: "Detalle del rostro: la cabeza ligeramente inclinada, los ojos y la boca entreabiertos.", en: "Detail of the face: the head slightly inclined, the eyes and mouth half open." },
		credit: "Archivo de la Cofradía",
	},
	yacenteEstudio3: {
		src: yacenteEstudio3Src,
		alt: { es: "El Cristo Yacente tendido sobre su sudario", en: "The Cristo Yacente lying on his shroud" },
		caption: { es: "El cuerpo de Cristo muerto, tendido sobre el sudario.", en: "The body of the dead Christ, lying on the shroud." },
		credit: "Archivo de la Cofradía",
	},
	yacenteEstudio4: {
		src: yacenteEstudio4Src,
		alt: { es: "El Cristo Yacente cubierto por un velo de tul", en: "The Cristo Yacente covered with a tulle veil" },
		caption: { es: "El Cristo Yacente bajo un velo de tul.", en: "The Cristo Yacente under a tulle veil." },
		credit: "Archivo de la Cofradía",
	},
	yacenteAntiguo1: {
		src: yacenteAntiguo1Src,
		alt: { es: "El Cristo Yacente sobre un paño rojo", en: "The Cristo Yacente on a red cloth" },
		caption: { es: "Fotografía antigua del Cristo Yacente sobre un paño rojo.", en: "Old photograph of the Cristo Yacente on a red cloth." },
		credit: "Archivo de la Cofradía",
	},
	yacenteFotografiaAntigua: {
		src: yacenteFotografiaAntiguaSrc,
		alt: { es: "El Cristo Yacente de cuerpo entero sobre una tarima con almohadones, en blanco y negro", en: "Full-length view of the Cristo Yacente on a low platform with cushions, in black and white" },
		caption: { es: "Fotografía antigua del Cristo Yacente, obra de Domingo Sánchez Mesa.", en: "Old photograph of the Cristo Yacente, by Domingo Sánchez Mesa." },
		credit: "Archivo de la Cofradía",
		focus: "2% center",
	},
	yacenteViaCrucis: {
		src: yacenteViaCrucisSrc,
		alt: { es: "El Cristo Yacente preparado para el vía crucis", en: "The Cristo Yacente prepared for the Way of the Cross" },
		caption: { es: "El Cristo, fuera de su urna, para el vía crucis.", en: "The Christ, outside his urn, for the Way of the Cross." },
		credit: "Archivo de la Cofradía",
	},
	yacenteRx1: {
		src: yacenteRx1Src,
		alt: { es: "Radiografía de la cabeza del Cristo Yacente", en: "X-ray of the head of the Cristo Yacente" },
		caption: { es: "Radiografía de la cabeza, con las puntillas de los ensambles.", en: "X-ray of the head, showing the nails of the joints." },
		credit: "Archivo de la Cofradía",
	},
	yacenteRx2: {
		src: yacenteRx2Src,
		alt: { es: "Radiografía de la mano del Cristo Yacente", en: "X-ray of the hand of the Cristo Yacente" },
		caption: { es: "Radiografía de la mano.", en: "X-ray of the hand." },
		credit: "Archivo de la Cofradía",
	},
	yacenteRx3: {
		src: yacenteRx3Src,
		alt: { es: "Radiografía de los pies del Cristo Yacente", en: "X-ray of the feet of the Cristo Yacente" },
		caption: { es: "Radiografía de los pies.", en: "X-ray of the feet." },
		credit: "Archivo de la Cofradía",
	},
	doloresEstudio1: {
		src: doloresEstudio1Src,
		focus: "top",
		alt: { es: "Rostro de Nuestra Señora de los Dolores con toca de encaje", en: "Face of Nuestra Señora de los Dolores with a lace veil" },
		caption: { es: "Nuestra Señora de los Dolores, de Antonio Illanes.", en: "Nuestra Señora de los Dolores, by Antonio Illanes." },
		credit: "Archivo de la Cofradía",
	},
	doloresEstudio2: {
		src: doloresEstudio2Src,
		alt: { es: "Nuestra Señora de los Dolores con las manos entrelazadas", en: "Nuestra Señora de los Dolores with her hands clasped" },
		caption: { es: "Las manos entrelazadas de la Virgen, rasgo original de la talla.", en: "The Virgin's clasped hands, an original feature of the carving." },
		credit: "Archivo de la Cofradía",
	},
	doloresEstudio3: {
		src: doloresEstudio3Src,
		alt: { es: "Nuestra Señora de los Dolores con mantilla negra", en: "Nuestra Señora de los Dolores with a black mantilla" },
		caption: { es: "La Virgen de luto, con mantilla negra.", en: "The Virgin in mourning, with a black mantilla." },
		credit: "Archivo de la Cofradía",
	},
	doloresEstudio4: {
		src: doloresEstudio4Src,
		alt: { es: "Rostro de Nuestra Señora de los Dolores", en: "Face of Nuestra Señora de los Dolores" },
		caption: { es: "Detalle del rostro de la Virgen.", en: "Detail of the Virgin's face." },
		credit: "Archivo de la Cofradía",
	},
	doloresSalida: {
		src: doloresSalidaSrc,
		focus: "center 35%",
		alt: { es: "Nuestra Señora de los Dolores con corona y rostrillo de encaje", en: "Nuestra Señora de los Dolores with crown and lace" },
		caption: { es: "La Virgen vestida para la salida procesional, con su corona de Reina.", en: "The Virgin dressed for the procession, with her crown as Queen." },
		credit: "Archivo de la Cofradía",
	},
	doloresRetablo: {
		src: doloresRetabloSrc,
		alt: { es: "Nuestra Señora de los Dolores en su retablo", en: "Nuestra Señora de los Dolores in her altarpiece" },
		caption: { es: "La Virgen en el retablo de Manuel González Ligero.", en: "The Virgin in the altarpiece by Manuel González Ligero." },
		credit: "Archivo de la Cofradía",
	},
	doloresAltarAntiguo: {
		src: doloresAltarAntiguoSrc,
		alt: { es: "Nuestra Señora de los Dolores en un altar de cultos", en: "Nuestra Señora de los Dolores on an altar of worship" },
		caption: { es: "La Virgen en un altar de cultos en la Iglesia Mayor.", en: "The Virgin on an altar of worship in the Iglesia Mayor." },
		credit: "Archivo de la Cofradía",
	},
	perezReina: {
		src: perezReinaSrc,
		alt: { es: "Retrato de Manuel Pérez Reina", en: "Portrait of Manuel Pérez Reina" },
		caption: { es: "D. Manuel Pérez Reina, hermano mayor fundador, fusilado en 1936.", en: "Manuel Pérez Reina, founding Hermano Mayor, shot in 1936." },
		credit: "Archivo de la Cofradía",
	},
	salidaVirgen1935: {
		src: salidaVirgen1935Src,
		alt: { es: "Primera salida de la Virgen como cofradía, 1935", en: "First procession of the Virgin as a brotherhood, 1935" },
		caption: { es: "Primera salida de la Virgen con la cofradía ya erigida. Viernes Santo, 19 de abril de 1935.", en: "First procession of the Virgin after the brotherhood's erection. Good Friday, 19 April 1935." },
		credit: "Archivo de la Cofradía",
	},
	salidaCristo1935: {
		src: salidaCristo1935Src,
		alt: { es: "Primera salida del Cristo como cofradía, 1935", en: "First procession of the Christ as a brotherhood, 1935" },
		caption: { es: "Primera salida del Santo Sepulcro con la cofradía ya erigida. Viernes Santo, 19 de abril de 1935.", en: "First procession of the Santo Sepulcro after the brotherhood's erection. Good Friday, 19 April 1935." },
		credit: "Archivo de la Cofradía",
	},
	grupo1948: {
		src: grupo1948Src,
		alt: { es: "Hermanos de la cofradía en 1948", en: "Brothers of the brotherhood in 1948" },
		caption: { es: "1948. Arriba: D. Pablo Arcas, D. Francisco Ortega de la Torre, D. Miguel Chinchilla Bueno, D. Manuel Chinchilla Lahoz, D. Francisco de Borja Rodríguez Martín y D. Francisco Blasco Rojas. Abajo: D. Manuel Martín, D. José Cabrera, D. Francisco Rojas Yesares y el capataz de los portadores del trono del Señor.", en: "1948. Top: Pablo Arcas, Francisco Ortega de la Torre, Miguel Chinchilla Bueno, Manuel Chinchilla Lahoz, Francisco de Borja Rodríguez Martín and Francisco Blasco Rojas. Bottom: Manuel Martín, José Cabrera, Francisco Rojas Yesares and the foreman of the bearers of the Lord's float." },
		credit: "Archivo de la Cofradía",
	},
	escoltaRomana1950: {
		src: escoltaRomana1950Src,
		alt: { es: "Escolta romana de la cofradía en 1950", en: "The brotherhood's Roman escort in 1950" },
		caption: { es: "1950. La escolta romana en la casa de D. Luis Pastor, en la plaza de España.", en: "1950. The Roman escort at the house of Luis Pastor, in the Plaza de España." },
		credit: "Archivo de la Cofradía",
	},
	urna1957: {
		src: urna1957Src,
		alt: { es: "La urna del Santo Sepulcro en 1957", en: "The urn of the Santo Sepulcro in 1957" },
		caption: { es: "El paso del Santo Sepulcro en 1957.", en: "The float of the Santo Sepulcro in 1957." },
		credit: "Archivo de la Cofradía",
	},
	grupo1958: {
		src: grupo1958Src,
		alt: { es: "Hermanos de la cofradía en 1958", en: "Brothers of the brotherhood in 1958" },
		caption: { es: "1958. D. Marcos Alcalde Pérez, D. Marcos Alcalde Alcalde, D. Antonio Rodríguez Vivas, D. Francisco Rubiño Herrera, D. Miguel Chinchilla Bueno y D. Carlos Hernández Díaz.", en: "1958. Marcos Alcalde Pérez, Marcos Alcalde Alcalde, Antonio Rodríguez Vivas, Francisco Rubiño Herrera, Miguel Chinchilla Bueno and Carlos Hernández Díaz." },
		credit: "Archivo de la Cofradía",
	},
	trono1959: {
		src: trono1959Src,
		alt: { es: "El trono del Señor en 1959", en: "The Lord's float in 1959" },
		caption: { es: "El trono del Señor en 1959.", en: "The Lord's float in 1959." },
		credit: "Archivo de la Cofradía",
	},
	guardiaCivil1959: {
		src: guardiaCivil1959Src,
		alt: { es: "La Guardia Civil, paliero de honor, en 1959", en: "The Civil Guard, honorary canopy-bearer, in 1959" },
		caption: { es: "1959. La Guardia Civil, nombrada Paliero de Honor de la cofradía. En el centro, el teniente D. José López Violeta.", en: "1959. The Civil Guard, named Honorary Canopy-Bearer of the brotherhood. In the centre, Lieutenant José López Violeta." },
		credit: "Archivo de la Cofradía",
	},
	escarapela1980: {
		src: escarapela1980Src,
		alt: { es: "Escarapela de la Escuela de Costaleros, 1980", en: "Badge of the School of Bearers, 1980" },
		caption: { es: "Escarapela de la Escuela de Costaleros de Motril, 1980.", en: "Badge of the Motril School of Bearers, 1980." },
		credit: "Archivo de la Cofradía",
	},
	viernesSanto1982: {
		src: viernesSanto1982Src,
		alt: { es: "El Santo Sepulcro el Viernes Santo de 1982", en: "The Santo Sepulcro on Good Friday 1982" },
		caption: { es: "Viernes Santo de 1982.", en: "Good Friday 1982." },
		credit: "Archivo de la Cofradía",
	},
	dolores1985: {
		src: dolores1985Src,
		alt: { es: "Nuestra Señora de los Dolores en 1985", en: "Nuestra Señora de los Dolores in 1985" },
		caption: { es: "Nuestra Señora de los Dolores en el 50 aniversario de la cofradía, 1985.", en: "Nuestra Señora de los Dolores on the brotherhood's 50th anniversary, 1985." },
		credit: "Archivo de la Cofradía",
	},
	corpus1985: {
		src: corpus1985Src,
		alt: { es: "Junta de Gobierno en el Corpus Christi de 1985", en: "Governing Board at Corpus Christi 1985" },
		caption: { es: "Corpus Christi de 1985. D. Eloy Robles Pérez, D. Francisco Posadas Estévez, D. Francisco Ortega de la Torre, D. Francisco Blasco Rojas y D. Jacinto Serón Quiles.", en: "Corpus Christi 1985. Eloy Robles Pérez, Francisco Posadas Estévez, Francisco Ortega de la Torre, Francisco Blasco Rojas and Jacinto Serón Quiles." },
		credit: "Archivo de la Cofradía",
	},
	capilla2005: {
		src: capilla2005Src,
		alt: { es: "Bendición de la capilla del Cristo en 2005", en: "Blessing of the Christ's chapel in 2005" },
		caption: { es: "17 de junio de 2005, tras la bendición del nuevo retablo del Cristo: D. Jesús Posadas Chinchilla, D. Abraham Ortega Moreno, D. Juan Luis Valdivieso Amate y D. José Joaquín Jerónimo Miranda.", en: "17 June 2005, after the blessing of the Christ's new altarpiece: Jesús Posadas Chinchilla, Abraham Ortega Moreno, Juan Luis Valdivieso Amate and José Joaquín Jerónimo Miranda." },
		credit: "Archivo de la Cofradía",
	},
	placa2010: {
		src: placa2010Src,
		alt: { es: "Descubrimiento de la placa a los fundadores, 2010", en: "Unveiling of the plaque to the founders, 2010" },
		caption: { es: "7 de febrero de 2010: descendientes de los hermanos fundadores y la Junta de Gobierno descubren la placa homenaje en el 75 aniversario.", en: "7 February 2010: descendants of the founding brothers and the Governing Board unveil the commemorative plaque on the 75th anniversary." },
		credit: "Archivo de la Cofradía",
	},
	viernesSanto2010: {
		src: viernesSanto2010Src,
		alt: { es: "Los dos pasos el Viernes Santo de 2010", en: "The two floats on Good Friday 2010" },
		caption: { es: "Viernes Santo de 2010, en el 75 aniversario de la cofradía.", en: "Good Friday 2010, on the brotherhood's 75th anniversary." },
		credit: "Archivo de la Cofradía",
	},
	urnaDetalle: {
		src: urnaDetalleSrc,
		alt: { es: "El Santo Sepulcro en su urna de plata", en: "The Santo Sepulcro in its silver urn" },
		caption: { es: "El Santo Sepulcro en su urna procesional.", en: "The Santo Sepulcro in its processional urn." },
		credit: "Archivo de la Cofradía",
	},
	urnaNoche: {
		src: urnaNocheSrc,
		alt: { es: "El paso del Santo Sepulcro de noche", en: "The float of the Santo Sepulcro at night" },
		caption: { es: "El paso del Santo Sepulcro por las calles de Motril.", en: "The float of the Santo Sepulcro in the streets of Motril." },
		credit: "Archivo de la Cofradía",
	},
	urnaPlata: {
		src: urnaPlataSrc,
		alt: { es: "La urna de plata del Santo Sepulcro", en: "The silver urn of the Santo Sepulcro" },
		caption: { es: "La urna repujada en plata del Santo Sepulcro.", en: "The silver repoussé urn of the Santo Sepulcro." },
		credit: "Archivo de la Cofradía",
	},
	alzada2010: {
		src: alzada2010Src,
		alt: { es: "Alzada de los pasos en la plaza de España, 2010", en: "The floats raised in the Plaza de España, 2010" },
		caption: { es: "Los dos pasos en la plaza de España, Viernes Santo de 2010.", en: "The two floats in the Plaza de España, Good Friday 2010." },
		credit: "Archivo de la Cofradía",
	},
	palioPuerta: {
		src: palioPuertaSrc,
		alt: { es: "El palio de la Virgen a la salida de la Iglesia Mayor", en: "The Virgin's canopy leaving the Iglesia Mayor" },
		caption: { es: "Nuestra Señora de los Dolores bajo palio, a la salida de la Iglesia Mayor.", en: "Nuestra Señora de los Dolores under her canopy, leaving the Iglesia Mayor." },
		credit: "Archivo de la Cofradía",
	},
	palioNoche: {
		src: palioNocheSrc,
		alt: { es: "El palio de Nuestra Señora de los Dolores de noche", en: "The canopy of Nuestra Señora de los Dolores at night" },
		caption: { es: "El paso de palio de la Virgen el Viernes Santo.", en: "The Virgin's canopied float on Good Friday." },
		credit: "Archivo de la Cofradía",
	},
	pasosInterior: {
		src: pasosInteriorSrc,
		alt: { es: "Los dos pasos en el interior de la Iglesia Mayor", en: "The two floats inside the Iglesia Mayor" },
		caption: { es: "Los pasos del Santo Sepulcro y de Nuestra Señora de los Dolores en la Iglesia Mayor, antes de la salida.", en: "The floats of the Santo Sepulcro and Nuestra Señora de los Dolores in the Iglesia Mayor before the procession." },
		credit: "Archivo de la Cofradía",
	},
	portadores: {
		src: portadoresSrc,
		alt: { es: "Hermanos portadores con el paso del Santo Sepulcro", en: "Bearers with the float of the Santo Sepulcro" },
		caption: { es: "Los hermanos portadores del Santo Sepulcro, a varal malagueño.", en: "The bearers of the Santo Sepulcro, on long poles in the Málaga style." },
		credit: "Archivo de la Cofradía",
	},
	palio1989: {
		src: palio1989Src,
		alt: { es: "El palio de la Virgen en 1989", en: "The Virgin's canopy in 1989" },
		caption: { es: "El paso de palio en 1989, año en que comenzó su reforma.", en: "The canopied float in 1989, the year its renovation began." },
		credit: "Archivo de la Cofradía",
	},
	retabloUrnaAntiguo: {
		src: retabloUrnaAntiguoSrc,
		alt: { es: "El Cristo en su urna ante el retablo de González Ligero", en: "The Christ in his urn before the altarpiece by González Ligero" },
		caption: { es: "El Santo Sepulcro ante el retablo de Manuel González Ligero.", en: "The Santo Sepulcro before the altarpiece by Manuel González Ligero." },
		credit: "Archivo de la Cofradía",
	},
	bocetoCapilla: {
		src: bocetoCapillaSrc,
		alt: { es: "Boceto de la capilla del Cristo con la urna", en: "Sketch of the Christ's chapel with the urn" },
		caption: { es: "Composición del proyecto del retablo de mármol de la capilla del Santo Sepulcro con la imagen de la urna incorporada (2005).", en: "Composite of the marble altarpiece design for the chapel of the Santo Sepulcro, with a photograph of the urn added (2005)." },
		credit: "Archivo de la Cofradía",
	},
	obraCapilla: {
		src: obraCapillaSrc,
		alt: { es: "Montaje del retablo de mármol de la capilla del Cristo", en: "Assembly of the marble altarpiece of the Christ's chapel" },
		caption: { es: "Montaje del retablo de mármol en la capilla del Cristo, 2005.", en: "Assembly of the marble altarpiece in the Christ's chapel, 2005." },
		credit: "Archivo de la Cofradía",
	},
	rubinoHerrera: {
		src: rubinoHerreraSrc,
		alt: { es: "Retrato de Francisco Rubiño Herrera", en: "Portrait of Francisco Rubiño Herrera" },
		caption: { es: "D. Francisco Rubiño Herrera, depositario en 1935, hermano mayor entre 1947 y 1961 y Hermano de Honor en 1961.", en: "Francisco Rubiño Herrera, treasurer in 1935, Hermano Mayor from 1947 to 1961 and Honorary Brother in 1961." },
		credit: "Archivo de la Cofradía",
	},
	roblesEstevez: {
		src: roblesEstevezSrc,
		alt: { es: "Retrato de Joaquín Robles Estévez", en: "Portrait of Joaquín Robles Estévez" },
		caption: { es: "Joaquín Robles Estévez, hermano mayor entre 1961 y 1966.", en: "Joaquín Robles Estévez, Hermano Mayor from 1961 to 1966." },
		credit: "Archivo de la Cofradía",
		date: false,
	},
	valdiviesoGonzalez: {
		src: valdiviesoGonzalezSrc,
		alt: { es: "Retrato de Fernando Valdivieso González", en: "Portrait of Fernando Valdivieso González" },
		caption: { es: "Fernando Valdivieso González, hermano mayor entre 1966 y 1974.", en: "Fernando Valdivieso González, Hermano Mayor from 1966 to 1974." },
		credit: "Archivo de la Cofradía",
		date: false,
	},
	posadasEstevez: {
		src: posadasEstevezSrc,
		alt: { es: "Retrato de Francisco Posadas Estévez", en: "Portrait of Francisco Posadas Estévez" },
		caption: { es: "Francisco Posadas Estévez, hermano mayor entre 1975 y 1988.", en: "Francisco Posadas Estévez, Hermano Mayor from 1975 to 1988." },
		credit: "Archivo de la Cofradía",
		date: false,
	},
	blascoRojas: {
		src: blascoRojasSrc,
		alt: { es: "Retrato de Francisco Blasco Rojas", en: "Portrait of Francisco Blasco Rojas" },
		caption: { es: "Francisco Blasco Rojas, hermano mayor entre 1988 y 1997.", en: "Francisco Blasco Rojas, Hermano Mayor from 1988 to 1997." },
		credit: "Archivo de la Cofradía",
		date: false,
	},
	valdiviesoAmate: {
		src: valdiviesoAmateSrc,
		alt: { es: "Retrato de Juan Luis Valdivieso Amate", en: "Portrait of Juan Luis Valdivieso Amate" },
		caption: { es: "Juan Luis Valdivieso Amate, hermano mayor entre 1997 y 2005.", en: "Juan Luis Valdivieso Amate, Hermano Mayor from 1997 to 2005." },
		credit: "Archivo de la Cofradía",
		date: false,
	},
	ortegaMoreno: {
		src: ortegaMorenoSrc,
		alt: { es: "Retrato de Abraham Ortega Moreno", en: "Portrait of Abraham Ortega Moreno" },
		caption: { es: "Abraham Ortega Moreno, hermano mayor entre 2005 y 2010.", en: "Abraham Ortega Moreno, Hermano Mayor from 2005 to 2010." },
		credit: "Archivo de la Cofradía",
		date: false,
	},
	jimenezArtilloFernando: {
		src: jimenezArtilloFernandoSrc,
		alt: { es: "Retrato de Fernando Jiménez Artillo", en: "Portrait of Fernando Jiménez Artillo" },
		caption: { es: "Fernando Jiménez Artillo, hermano mayor entre 2010 y 2015.", en: "Fernando Jiménez Artillo, Hermano Mayor from 2010 to 2015." },
		credit: "Archivo de la Cofradía",
		date: false,
	},
	jimenezArtilloCarmen: {
		src: jimenezArtilloCarmenSrc,
		alt: { es: "Retrato de María del Carmen Jiménez Artillo", en: "Portrait of María del Carmen Jiménez Artillo" },
		caption: { es: "María del Carmen Jiménez Artillo, hermana mayor entre 2015 y 2019.", en: "María del Carmen Jiménez Artillo, Hermana Mayor from 2015 to 2019." },
		credit: "Archivo de la Cofradía",
		date: false,
	},
	jeronimoMiranda: {
		src: jeronimoMirandaSrc,
		alt: { es: "Retrato de José Joaquín Jerónimo Miranda", en: "Portrait of José Joaquín Jerónimo Miranda" },
		caption: { es: "José Joaquín Jerónimo Miranda, hermano mayor entre 2019 y 2021.", en: "José Joaquín Jerónimo Miranda, Hermano Mayor from 2019 to 2021." },
		credit: "Archivo de la Cofradía",
		date: false,
	},
	correaGaleote: {
		src: correaGaleoteSrc,
		alt: { es: "Retrato de David Correa Galeote", en: "Portrait of David Correa Galeote" },
		caption: { es: "David Correa Galeote, hermano mayor desde 2022.", en: "David Correa Galeote, Hermano Mayor since 2022." },
		credit: "Archivo de la Cofradía",
		date: false,
	},
	charla2024a: {
		src: charla2024aSrc,
		alt: { es: "Primera conferencia del ciclo de 2024", en: "First lecture of the 2024 cycle" },
		caption: { es: "19 de enero de 2024: conferencia del Rdo. D. José Gabriel Martín Rodríguez en el Palacio Ruiz de Castro.", en: "19 January 2024: lecture by José Gabriel Martín Rodríguez at the Palacio Ruiz de Castro." },
		credit: "Archivo de la Cofradía",
	},
	charla2024b: {
		src: charla2024bSrc,
		alt: { es: "Conferencia de Domingo López Fernández, 2024", en: "Lecture by Domingo López Fernández, 2024" },
		caption: { es: "2 de febrero de 2024: conferencia de D. Domingo López Fernández sobre la Hermandad de Caridad de 1816.", en: "2 February 2024: lecture by Domingo López Fernández on the Brotherhood of Charity of 1816." },
		credit: "Archivo de la Cofradía",
	},
	custodiaEstudio: {
		src: custodiaEstudioSrc,
		focus: "top",
		alt: { es: "Custodia del Corpus Christi de la Iglesia Mayor de Motril con la Sagrada Forma", en: "Corpus Christi monstrance of the Iglesia Mayor of Motril with the Sacred Host" },
		caption: { es: "La custodia del Corpus Christi de la Iglesia Mayor de la Encarnación, con el viril que guarda la Sagrada Forma.", en: "The Corpus Christi monstrance of the Iglesia Mayor de la Encarnación, with the lunette that holds the Sacred Host." },
		credit: "Archivo de la Cofradía",
	},
	custodiaDetalle: {
		src: custodiaDetalleSrc,
		focus: "center 25%",
		alt: { es: "Detalle del sol y el viril de la custodia del Corpus Christi", en: "Detail of the sunburst and lunette of the Corpus Christi monstrance" },
		caption: { es: "Detalle del sol de la custodia con la Sagrada Forma: los rayos rectos y flameados, el cerco de esmaltes y pedrería y la crestería que rodea el viril.", en: "Detail of the monstrance's sunburst with the Sacred Host: straight and flaming rays, the ring of enamels and stones and the openwork around the lunette." },
		credit: "Archivo de la Cofradía",
	},
	custodiaTrono: {
		src: custodiaTronoSrc,
		alt: { es: "La custodia sobre su trono procesional del Corpus Christi, entre flores blancas y candelabros", en: "The monstrance on its Corpus Christi processional throne, among white flowers and candlesticks" },
		caption: { es: "La custodia sobre el trono procesional del Corpus Christi, utilizado hasta 2025.", en: "The monstrance on the Corpus Christi processional throne, used until 2025." },
		credit: "Archivo de la Cofradía",
	},
	caridadAltar: {
		src: caridadAltarSrc,
		alt: { es: "María Santísima de la Caridad en su altar", en: "María Santísima de la Caridad on her altar" },
		caption: { es: "María Santísima de la Caridad en su altar, con saya rosa y manto de tisú.", en: "María Santísima de la Caridad on her altar, in a pink skirt and a lamé mantle." },
		credit: "Archivo de la Cofradía",
	},
	caridadBusto: {
		src: caridadBustoSrc,
		alt: { es: "Busto de María Santísima de la Caridad con corona", en: "Bust of María Santísima de la Caridad with her crown" },
		caption: { es: "María Santísima de la Caridad, vestida para su procesión de 2026.", en: "María Santísima de la Caridad, dressed for her 2026 procession." },
		credit: "Archivo de la Cofradía",
	},
	caridadPerfil: {
		src: caridadPerfilSrc,
		focus: "center 25%",
		alt: { es: "María Santísima de la Caridad con manto bordado y rosarios", en: "María Santísima de la Caridad with an embroidered mantle and rosaries" },
		caption: { es: "Marzo de 2026: la Virgen de la Caridad con manto bordado en oro, fajín rojo y los rosarios ofrecidos por sus devotos.", en: "March 2026: the Virgin of Charity with a gold-embroidered mantle, a red sash and the rosaries offered by her devotees." },
		credit: "Archivo de la Cofradía",
	},
	caridadRostro: {
		src: caridadRostroSrc,
		focus: "center 75%",
		alt: { es: "Rostro de María Santísima de la Caridad", en: "Face of María Santísima de la Caridad" },
		caption: { es: "El rostro de María Santísima de la Caridad, obra de Israel Cornejo Sánchez (2024).", en: "The face of María Santísima de la Caridad, by Israel Cornejo Sánchez (2024)." },
		credit: "Archivo de la Cofradía",
	},
	caridadProcesion2026: {
		src: caridadProcesion2026Src,
		alt: { es: "La Virgen de la Caridad en la nave de la Iglesia Mayor", en: "The Virgin of Charity in the nave of the Iglesia Mayor" },
		caption: { es: "21 de marzo de 2026: la Virgen de la Caridad recorre la nave de la Iglesia Mayor.", en: "21 March 2026: the Virgin of Charity is carried down the nave of the Iglesia Mayor." },
		credit: "Archivo de la Cofradía",
	},
	corpus2019: {
		src: corpus2019Src,
		alt: { es: "La custodia de la Iglesia Mayor bajo el cielo de Motril", en: "The monstrance of the Iglesia Mayor under the Motril sky" },
		caption: { es: "La custodia de la Iglesia Mayor, imagen del cartel del Corpus Christi de 2019.", en: "The monstrance of the Iglesia Mayor, the image of the 2019 Corpus Christi poster." },
		credit: "Parroquia de la Encarnación",
	},
	custodiaAdoracion: {
		src: custodiaAdoracionSrc,
		alt: { es: "La custodia de la Iglesia Mayor entre cirios", en: "The monstrance of the Iglesia Mayor between candles" },
		caption: { es: "La custodia de la Iglesia Mayor.", en: "The monstrance of the Iglesia Mayor." },
		credit: "Parroquia de la Encarnación",
	},
	lapidaBelluga: {
		src: lapidaBellugaSrc,
		alt: { es: "Lápida sepulcral del cardenal Belluga en Roma", en: "Tombstone of Cardinal Belluga in Rome" },
		caption: { es: "Lápida sepulcral del cardenal Belluga en Roma, en mármoles de colores, con su escudo bajo el capelo cardenalicio. La inscripción recuerda que el papa Benedicto XIV le dedicó este monumento.", en: "Cardinal Belluga's tombstone in Rome, in coloured marbles, with his coat of arms under the cardinal's hat. The inscription records that Pope Benedict XIV dedicated this monument to him." },
		credit: "Archivo de la Cofradía",
	},
	lapidaBellugaEscudo: {
		src: lapidaBellugaEscudoSrc,
		alt: { es: "Escudo del cardenal Belluga en su lápida de Roma", en: "Cardinal Belluga's coat of arms on his tombstone in Rome" },
		caption: { es: "Detalle del escudo en la lápida: la cruz con rayos y el corazón, bajo el capelo y las borlas cardenalicias.", en: "Detail of the arms on the tombstone: the cross with rays and the heart, under the cardinal's hat and tassels." },
		credit: "Archivo de la Cofradía",
	},
	altarCorpus2026: {
		src: altarCorpus2026Src,
		alt: { es: "Altar de la cofradía en el Corpus Christi de 2026", en: "The brotherhood's altar at Corpus Christi 2026" },
		caption: { es: "Altar de la cofradía en el recorrido de la procesión del Corpus Christi de 2026.", en: "The brotherhood's altar on the route of the 2026 Corpus Christi procession." },
		credit: "Archivo de la Cofradía",
	},
	altarCorpus2026Noche: {
		src: altarCorpus2026NocheSrc,
		alt: { es: "Altar del Corpus Christi de 2026 iluminado", en: "The 2026 Corpus Christi altar lit up" },
		caption: { es: "El altar del Corpus Christi de 2026, iluminado, a la espera del paso del Santísimo.", en: "The 2026 Corpus Christi altar, lit up, awaiting the passing of the Blessed Sacrament." },
		credit: "Archivo de la Cofradía",
	},
	altarCorpus2026Detalle: {
		src: altarCorpus2026DetalleSrc,
		alt: { es: "Detalle del altar del Corpus Christi de 2026", en: "Detail of the 2026 Corpus Christi altar" },
		caption: { es: "Detalle del altar: el sagrario, el pan, las uvas y las espigas, signos de la Eucaristía.", en: "Detail of the altar: the tabernacle, bread, grapes and ears of wheat, signs of the Eucharist." },
		credit: "Archivo de la Cofradía",
	},
	corpusMisa: {
		src: corpusMisaSrc,
		alt: { es: "La custodia en su trono durante la misa del Corpus Christi", en: "The monstrance on its throne during the Corpus Christi Mass" },
		caption: { es: "La custodia, en su trono entre espigas y flores blancas, durante la misa del Corpus Christi en la Iglesia Mayor.", en: "The monstrance on its throne, among ears of wheat and white flowers, during the Corpus Christi Mass in the Iglesia Mayor." },
		credit: "Archivo de la Cofradía",
	},
	corpusEntrada: {
		src: corpusEntradaSrc,
		alt: { es: "La custodia vuelve a la Iglesia Mayor al final de la procesión del Corpus", en: "The monstrance returns to the Iglesia Mayor at the end of the Corpus procession" },
		caption: { es: "La custodia entra en la Iglesia Mayor al término de la procesión del Corpus Christi, acompañada por el palio y las hermandades.", en: "The monstrance enters the Iglesia Mayor at the end of the Corpus Christi procession, accompanied by the canopy and the brotherhoods." },
		credit: "Archivo de la Cofradía",
	},
	corpusEntradaDetalle: {
		src: corpusEntradaDetalleSrc,
		alt: { es: "La custodia bajo el arco de la Iglesia Mayor", en: "The monstrance under the arch of the Iglesia Mayor" },
		caption: { es: "La custodia, bajo el arco de la puerta de la Iglesia Mayor, a su regreso de la procesión del Corpus Christi.", en: "The monstrance under the arch of the doorway of the Iglesia Mayor, on its return from the Corpus Christi procession." },
		credit: "Archivo de la Cofradía",
	},
	cultosMensuales: {
		src: cultosMensualesSrc,
		alt: { es: "Cultos mensuales de la cofradía ante el altar mayor de la Iglesia Mayor", en: "The brotherhood's monthly worship before the high altar of the Iglesia Mayor" },
		caption: { es: "Altar mayor de la Iglesia Mayor de la Encarnación, donde la cofradía celebra sus cultos mensuales.", en: "High altar of the Iglesia Mayor de la Encarnación, where the brotherhood holds its monthly worship." },
		credit: "Archivo de la Cofradía",
	},
	claustral2026Jovenes: {
		src: claustral2026JovenesSrc,
		alt: { es: "Jóvenes de la cofradía en adoración ante el Santísimo", en: "Young members of the brotherhood in adoration before the Blessed Sacrament" },
		caption: { es: "Hora Santa joven: los jóvenes de la cofradía, en oración ante el Santísimo expuesto en el altar mayor de la Iglesia Mayor.", en: "Youth Holy Hour: the brotherhood's young members in prayer before the Blessed Sacrament exposed on the high altar of the Iglesia Mayor." },
		credit: "Archivo de la Cofradía",
	},
	claustral2026Altar: {
		src: claustral2026AltarSrc,
		alt: { es: "El Santísimo expuesto en el altar mayor de la Iglesia Mayor", en: "The Blessed Sacrament exposed on the high altar of the Iglesia Mayor" },
		caption: { es: "Hora Santa joven: el altar mayor, exornado con flores, con el Santísimo expuesto.", en: "Youth Holy Hour: the high altar, decorated with flowers, with the Blessed Sacrament exposed." },
		credit: "Archivo de la Cofradía",
	},
	claustral2026Custodia: {
		src: claustral2026CustodiaSrc,
		alt: { es: "La custodia ante el sagrario del altar mayor", en: "The monstrance before the tabernacle of the high altar" },
		caption: { es: "El Santísimo en la custodia ante el sagrario de plata del altar mayor, durante una Hora Santa joven.", en: "The Blessed Sacrament in the monstrance before the silver tabernacle of the high altar, during a youth Holy Hour." },
		credit: "Archivo de la Cofradía",
	},
	horaSantaVelas: {
		src: horaSantaVelasSrc,
		alt: { es: "Hora Santa joven a la luz de las velas", en: "Youth Holy Hour by candlelight" },
		caption: { es: "Hora Santa joven: el Santísimo expuesto en el altar mayor y las gradas iluminadas con velas.", en: "Youth Holy Hour: the Blessed Sacrament exposed on the high altar and the steps lit with candles." },
		credit: "Archivo de la Cofradía",
	},
	horaSantaCustodia: {
		src: horaSantaCustodiaSrc,
		alt: { es: "El Santísimo expuesto durante la Hora Santa joven", en: "The Blessed Sacrament exposed during the youth Holy Hour" },
		caption: { es: "El Santísimo expuesto en la custodia durante una Hora Santa joven.", en: "The Blessed Sacrament exposed in the monstrance during a youth Holy Hour." },
		credit: "Archivo de la Cofradía",
	},
	triduo2026Altar: {
		src: triduo2026AltarSrc,
		alt: { es: "Altar del triduo cuaresmal de 2026 con Nuestra Señora de los Dolores", en: "The 2026 Lenten triduum altar with Nuestra Señora de los Dolores" },
		caption: { es: "Altar del triduo cuaresmal de 2026: Nuestra Señora de los Dolores, de luto, entre candelería y flores rojas.", en: "The 2026 Lenten triduum altar: Nuestra Señora de los Dolores in mourning, among candles and red flowers." },
		credit: "Archivo de la Cofradía",
	},
	triduo2026Cristo: {
		src: triduo2026CristoSrc,
		alt: { es: "El Santo Sepulcro ante el altar del triduo de 2026", en: "The Santo Sepulcro before the 2026 triduum altar" },
		caption: { es: "Triduo cuaresmal de 2026: el Señor yacente sobre el sudario, con la corona de espinas y los clavos, ante su Madre.", en: "2026 Lenten triduum: the recumbent Lord on the shroud, with the crown of thorns and the nails, before his Mother." },
		credit: "Archivo de la Cofradía",
	},
	triduo2026: {
		src: triduo2026Src,
		alt: { es: "El altar del triduo cuaresmal de 2026", en: "The 2026 Lenten triduum altar" },
		caption: { es: "El altar del triduo cuaresmal de 2026, con el Santo Sepulcro a los pies de Nuestra Señora de los Dolores.", en: "The 2026 Lenten triduum altar, with the Santo Sepulcro at the feet of Nuestra Señora de los Dolores." },
		credit: "Archivo de la Cofradía",
	},
	viaCrucis2026: {
		src: viaCrucis2026Src,
		alt: { es: "Hermanos portan al Señor en el vía crucis de 2026", en: "Members carry the Lord in the 2026 Way of the Cross" },
		caption: { es: "Vía crucis de 2026: los hermanos portan al Señor sobre el sudario.", en: "Way of the Cross 2026: members carry the Lord on the shroud." },
		credit: "Archivo de la Cofradía",
	},
	horaSantaCuaresma: {
		src: horaSantaCuaresmaSrc,
		alt: { es: "El Santísimo expuesto en el altar mayor durante una Hora Santa joven de Cuaresma", en: "The Blessed Sacrament exposed on the high altar during a Lenten youth Holy Hour" },
		caption: { es: "Hora Santa joven en Cuaresma: el Santísimo expuesto ante el sagrario y las gradas del presbiterio iluminadas con velas.", en: "Lenten youth Holy Hour: the Blessed Sacrament exposed before the tabernacle and the sanctuary steps lit with candles." },
		credit: "Archivo de la Cofradía",
	},
	horaSantaRetablo: {
		src: horaSantaRetabloSrc,
		alt: { es: "Hora Santa joven ante el retablo mayor de la Iglesia Mayor", en: "Youth Holy Hour before the high altarpiece of the Iglesia Mayor" },
		caption: { es: "Hora Santa joven en Cuaresma, ante el retablo mayor de la Iglesia Mayor de la Encarnación.", en: "Lenten youth Holy Hour before the high altarpiece of the Iglesia Mayor de la Encarnación." },
		credit: "Archivo de la Cofradía",
	},
	triduo2026Cenital: {
		src: triduo2026CenitalSrc,
		alt: { es: "El Señor yacente sobre el sudario, visto desde lo alto", en: "The recumbent Lord on the shroud, seen from above" },
		caption: { es: "Triduo cuaresmal de 2026: el Señor yacente sobre el sudario, con la corona de espinas y los clavos.", en: "2026 Lenten triduum: the recumbent Lord on the shroud, with the crown of thorns and the nails." },
		credit: "Archivo de la Cofradía",
	},
	stabat2026Rostro: {
		src: stabat2026RostroSrc,
		alt: { es: "Nuestra Señora de los Dolores, de luto, para el Stabat Mater de 2026", en: "Nuestra Señora de los Dolores in mourning for the 2026 Stabat Mater" },
		caption: { es: "Nuestra Señora de los Dolores, vestida de luto con la corona de espinas entre las manos, en el Viernes de Dolores de 2026.", en: "Nuestra Señora de los Dolores in mourning, holding the crown of thorns, on the Friday of Sorrows 2026." },
		credit: "Archivo de la Cofradía",
	},
	stabat2026Cartel: {
		src: stabat2026CartelSrc,
		alt: { es: "Cartel del Stabat Mater de 2026", en: "Poster for the 2026 Stabat Mater" },
		caption: { es: "Cartel del Stabat Mater de Pergolesi por Odysée Ensemble, 27 de marzo de 2026, en la Iglesia Mayor de la Encarnación.", en: "Poster for Pergolesi's Stabat Mater by Odysée Ensemble, 27 March 2026, in the Iglesia Mayor de la Encarnación." },
		credit: "Archivo de la Cofradía",
	},
	stabat2026Odysee: {
		src: stabat2026OdyseeSrc,
		alt: { es: "Odysée Ensemble ante Nuestra Señora de los Dolores", en: "Odysée Ensemble before Nuestra Señora de los Dolores" },
		caption: { es: "Los músicos de Odysée Ensemble ante Nuestra Señora de los Dolores tras el Stabat Mater de 2026.", en: "The musicians of Odysée Ensemble before Nuestra Señora de los Dolores after the 2026 Stabat Mater." },
		credit: "Archivo de la Cofradía",
	},
	stabat2018Concierto: {
		src: stabat2018ConciertoSrc,
		alt: { es: "Concierto de música sacra en la Iglesia Mayor ante las imágenes titulares", en: "Sacred music concert in the Iglesia Mayor before the titular images" },
		caption: { es: "Concierto con el Stabat Mater de Vivaldi, organizado por la cofradía y el Ayuntamiento en marzo de 2018.", en: "Concert with Vivaldi’s Stabat Mater, organised by the brotherhood and the Town Council in March 2018." },
		credit: "Ayuntamiento de Motril",
	},
	stabat2026Nave: {
		src: stabat2026NaveSrc,
		alt: { es: "La Virgen, cubierta con su manto, en la nave de la Iglesia Mayor", en: "The Virgin, covered by her mantle, in the nave of the Iglesia Mayor" },
		caption: { es: "Stabat Mater de 2026: la Virgen recorre, cubierta con su manto, la nave central de la Iglesia Mayor.", en: "Stabat Mater 2026: the Virgin, covered by her mantle, is carried along the central nave of the Iglesia Mayor." },
		credit: "Archivo de la Cofradía",
	},
	stabat2026Andas: {
		src: stabat2026AndasSrc,
		alt: { es: "Nuestra Señora de los Dolores en sus andas ante el altar mayor", en: "Nuestra Señora de los Dolores on her platform before the high altar" },
		caption: { es: "Nuestra Señora de los Dolores en las andas del Stabat Mater, ante el altar mayor de la Iglesia Mayor, Viernes de Dolores de 2026.", en: "Nuestra Señora de los Dolores on the Stabat Mater platform before the high altar of the Iglesia Mayor, Friday of Sorrows 2026." },
		credit: "Archivo de la Cofradía",
	},
	viaCrucis2026Calle: {
		src: viaCrucis2026CalleSrc,
		alt: { es: "Los hermanos portan al Señor por las calles en el vía crucis de 2026", en: "Members carry the Lord through the streets in the 2026 Way of the Cross" },
		caption: { es: "Vía crucis de 2026: los hermanos portan al Señor sobre el sudario por las calles del centro, bajo el palio de respeto.", en: "Way of the Cross 2026: members carry the Lord on the shroud through the streets of the centre, under the canopy of respect." },
		credit: "Archivo de la Cofradía",
	},
	viaCrucis2026Detalle: {
		src: viaCrucis2026DetalleSrc,
		alt: { es: "El Señor yacente sobre el sudario durante el vía crucis", en: "The recumbent Lord on the shroud during the Way of the Cross" },
		caption: { es: "Vía crucis de 2026: el Señor yacente, con la llaga del costado, sobre el sudario.", en: "Way of the Cross 2026: the recumbent Lord, with the wound in his side, on the shroud." },
		credit: "Archivo de la Cofradía",
	},
	viaCrucis2026Salida: {
		src: viaCrucis2026SalidaSrc,
		alt: { es: "El Señor sale de la Iglesia Mayor en el vía crucis", en: "The Lord leaves the Iglesia Mayor in the Way of the Cross" },
		caption: { es: "Vía crucis de 2026: los hermanos portan al Señor a la salida de la Iglesia Mayor.", en: "Way of the Cross 2026: members carry the Lord out of the Iglesia Mayor." },
		credit: "Archivo de la Cofradía",
	},
	viaCrucis2026Acolitos: {
		src: viaCrucis2026AcolitosSrc,
		alt: { es: "Acólitos e incensarios abren el vía crucis", en: "Acolytes and thurifers open the Way of the Cross" },
		caption: { es: "Vía crucis de 2026: los acólitos con los ciriales y los incensarios ante la Iglesia Mayor, seguidos por el palio de respeto.", en: "Way of the Cross 2026: acolytes with processional candles and thurifers before the Iglesia Mayor, followed by the canopy of respect." },
		credit: "Archivo de la Cofradía",
	},
	cartel2026: {
		src: cartel2026Src,
		alt: { es: "Cartel del Viernes Santo de 2026", en: "2026 Good Friday poster" },
		caption: { es: "Cartel del Viernes Santo de 2026: el rostro del Señor yacente, obra pictórica de María del Carmen Puentedura Bautista a partir de una fotografía de Natalia Ruiz Ruiz.", en: "2026 Good Friday poster: the face of the recumbent Lord, a painting by María del Carmen Puentedura Bautista based on a photograph by Natalia Ruiz Ruiz." },
		credit: "Cofradía del Santo Sepulcro y Nuestra Señora de los Dolores",
	},
	cartel2026Presentacion: {
		src: cartel2026PresentacionSrc,
		alt: { es: "Presentación del cartel de 2026", en: "Presentation of the 2026 poster" },
		caption: { es: "Presentación del cartel de 2026. De izquierda a derecha: Natalia Ruiz Ruiz, autora de la fotografía; David Correa Galeote, hermano mayor; Santiago Rodríguez, presentador del cartel y nieto de la pintora, y María del Carmen Puentedura Bautista, autora del cuadro.", en: "Presentation of the 2026 poster. From left to right: Natalia Ruiz Ruiz, the photographer; David Correa Galeote, hermano mayor; Santiago Rodríguez, who presented the poster and is the painter's grandson; and María del Carmen Puentedura Bautista, the painter." },
		credit: "Archivo de la Cofradía",
	},
	cartel2026Fotografia: {
		src: cartel2026FotografiaSrc,
		alt: { es: "Fotografía del rostro del Señor yacente", en: "Photograph of the face of the recumbent Lord" },
		caption: { es: "La fotografía de Natalia Ruiz Ruiz que sirvió de base al cartel de 2026.", en: "Natalia Ruiz Ruiz's photograph on which the 2026 poster was based." },
		credit: "Natalia Ruiz Ruiz",
	},
	cartel2026Cuadro: {
		src: cartel2026CuadroSrc,
		alt: { es: "El cuadro del cartel de 2026 en el caballete", en: "The painting for the 2026 poster on the easel" },
		caption: { es: "El cuadro de María del Carmen Puentedura Bautista para el cartel de 2026, en su taller.", en: "María del Carmen Puentedura Bautista's painting for the 2026 poster, in her studio." },
		credit: "Archivo de la Cofradía",
	},
	dolores15Altar: {
		src: dolores15AltarSrc,
		alt: { es: "Nuestra Señora de los Dolores en su altar de cultos del 15 de septiembre", en: "Nuestra Señora de los Dolores on her altar for 15 September" },
		caption: { es: "Nuestra Señora de los Dolores en el altar de cultos de la festividad de los Dolores Gloriosos, bajo dosel, entre candelería y flores.", en: "Nuestra Señora de los Dolores on the altar for the feast of the Glorious Sorrows, under a canopy, among candles and flowers." },
		credit: "Archivo de la Cofradía",
	},
	dolores15Perfil: {
		src: dolores15PerfilSrc,
		alt: { es: "Perfil de Nuestra Señora de los Dolores", en: "Profile of Nuestra Señora de los Dolores" },
		caption: { es: "Nuestra Señora de los Dolores, de perfil, con el manto de terciopelo negro y la mantilla de encaje.", en: "Nuestra Señora de los Dolores in profile, with her black velvet mantle and lace mantilla." },
		credit: "Archivo de la Cofradía",
	},
	dolores15Rostro: {
		src: dolores15RostroSrc,
		alt: { es: "Nuestra Señora de los Dolores entre la candelería", en: "Nuestra Señora de los Dolores among the candles" },
		caption: { es: "Nuestra Señora de los Dolores, con el puñal y la corona de salida, en su altar de cultos.", en: "Nuestra Señora de los Dolores, with the dagger and her processional crown, on her altar of worship." },
		credit: "Archivo de la Cofradía",
	},
	dolores15Incienso: {
		src: dolores15InciensoSrc,
		alt: { es: "El celebrante inciensa a Nuestra Señora de los Dolores", en: "The celebrant incenses Nuestra Señora de los Dolores" },
		caption: { es: "Festividad de los Dolores Gloriosos: el celebrante inciensa a la Virgen durante la misa.", en: "Feast of the Glorious Sorrows: the celebrant incenses the Virgin during Mass." },
		credit: "Archivo de la Cofradía",
	},
	dolores15Besamanos: {
		src: dolores15BesamanosSrc,
		alt: { es: "Besamanos a Nuestra Señora de los Dolores", en: "Besamanos of Nuestra Señora de los Dolores" },
		caption: { es: "Al terminar la misa, Nuestra Señora de los Dolores queda expuesta en devoto besamanos.", en: "After Mass, Nuestra Señora de los Dolores is displayed for the devout besamanos." },
		credit: "Archivo de la Cofradía",
	},
	espigas2026Adoracion: {
		src: espigas2026AdoracionSrc,
		alt: { es: "Adoración ante el Santísimo antes de la procesión de las Espigas", en: "Adoration before the Blessed Sacrament before the procession of the Ears of Wheat" },
		caption: { es: "Procesión de las Espigas de 2026: adoración ante el Santísimo antes de la salida.", en: "Procession of the Ears of Wheat 2026: adoration before the Blessed Sacrament before setting out." },
		credit: "Archivo de la Cofradía",
	},
	espigas2026Salida: {
		src: espigas2026SalidaSrc,
		alt: { es: "El Santísimo sale bajo palio en la procesión de las Espigas", en: "The Blessed Sacrament goes out under a canopy in the procession of the Ears of Wheat" },
		caption: { es: "Procesión de las Espigas de 2026: el sacerdote sale con la custodia bajo palio.", en: "Procession of the Ears of Wheat 2026: the priest goes out with the monstrance under a canopy." },
		credit: "Archivo de la Cofradía",
	},
	espigas2026Bacala: {
		src: espigas2026BacalaSrc,
		alt: { es: "La bacalá de la cofradía en la procesión de las Espigas", en: "The brotherhood's bacalá in the procession of the Ears of Wheat" },
		caption: { es: "Procesión de las Espigas de 2026: la \"bacalá\" de la cofradía acompaña al cortejo por las calles.", en: "Procession of the Ears of Wheat 2026: the brotherhood's \"bacalá\" accompanies the procession through the streets." },
		credit: "Archivo de la Cofradía",
	},
	espigas2026Ermita: {
		src: espigas2026ErmitaSrc,
		alt: { es: "La procesión de las Espigas ante una ermita de los barrios altos", en: "The procession of the Ears of Wheat before a chapel in the upper districts" },
		caption: { es: "Procesión de las Espigas de 2026: el cortejo, con el palio y la \"bacalá\", ante una ermita de los barrios altos de Motril.", en: "Procession of the Ears of Wheat 2026: the procession, with the canopy and the \"bacalá\", before a chapel in the upper districts of Motril." },
		credit: "Archivo de la Cofradía",
	},
	espigas2026Custodia: {
		src: espigas2026CustodiaSrc,
		alt: { es: "El sacerdote porta la custodia por las calles", en: "The priest carries the monstrance through the streets" },
		caption: { es: "Procesión de las Espigas de 2026: el sacerdote porta la custodia pequeña bajo palio.", en: "Procession of the Ears of Wheat 2026: the priest carries the small monstrance under a canopy." },
		credit: "Archivo de la Cofradía",
	},
	espigas2026Regreso: {
		src: espigas2026RegresoSrc,
		alt: { es: "La procesión de las Espigas regresa a la Iglesia Mayor", en: "The procession of the Ears of Wheat returns to the Iglesia Mayor" },
		caption: { es: "Procesión de las Espigas de 2026: el regreso a la Iglesia Mayor de la Encarnación.", en: "Procession of the Ears of Wheat 2026: the return to the Iglesia Mayor de la Encarnación." },
		credit: "Archivo de la Cofradía",
	},
	claustral2026: {
		src: claustral2026Src,
		alt: { es: "El Santísimo bajo palio en la procesión claustral de 2026", en: "The Blessed Sacrament under a canopy in the 2026 procession inside the church" },
		caption: { es: "21 de junio de 2026: los jóvenes de la cofradía portan el palio en la procesión claustral con el Santísimo por las naves de la Iglesia Mayor.", en: "21 June 2026: the brotherhood's young members carry the canopy in the procession with the Blessed Sacrament through the aisles of the Iglesia Mayor." },
		credit: "Archivo de la Cofradía",
	},
	cruzCofradia: {
		src: cruzCofradiaSrc,
		alt: { es: "Cruz y emblema de la cofradía", en: "Cross and emblem of the brotherhood" },
		caption: { es: "Cruz y emblema de la cofradía, tomados del membrete oficial.", en: "Cross and emblem of the brotherhood, taken from the official letterhead." },
		credit: "Archivo de la Cofradía",
	},
	logoLxxv: {
		src: logoLxxvSrc,
		date: false,
		alt: { es: "Logotipo del LXXV aniversario: Nuestra Señora de los Dolores, 1952-2027", en: "Logo of the 75th anniversary: Nuestra Señora de los Dolores, 1952-2027" },
		caption: { es: "Logotipo del LXXV aniversario de Nuestra Señora de los Dolores (1952-2027).", en: "Logo of the 75th anniversary of Nuestra Señora de los Dolores (1952-2027)." },
		credit: "Archivo de la Cofradía",
		lxxv: true,
	},
	retratoSanchezMesa: {
		src: retratoSanchezMesaSrc,
		alt: { es: "Retrato de Domingo Sánchez Mesa, imaginero", en: "Portrait of the sculptor Domingo Sánchez Mesa" },
		caption: { es: "Domingo Sánchez Mesa, autor del Cristo Yacente (1948).", en: "Domingo Sánchez Mesa, sculptor of the Cristo Yacente (1948)." },
		credit: "Archivo de la Cofradía",
	},
	retratoIsraelCornejo: {
		src: retratoIsraelCornejoSrc,
		alt: { es: "Israel Cornejo Sánchez policromando una imagen en su taller", en: "Israel Cornejo Sánchez painting a sculpture in his workshop" },
		caption: { es: "Israel Cornejo Sánchez, autor de María Santísima de la Caridad (2024), en su taller.", en: "Israel Cornejo Sánchez, sculptor of María Santísima de la Caridad (2024), in his workshop." },
		credit: "",
	},
	illanesTrabajando1930: {
		src: illanesTrabajando1930Src,
		alt: { es: "Antonio Illanes trabajando con una modelo en su taller", en: "Antonio Illanes working with a model in his studio" },
		caption: { es: "Antonio Illanes, autor de Nuestra Señora de los Dolores (1951), trabajando con una modelo, hacia 1930.", en: "Antonio Illanes, sculptor of Nuestra Señora de los Dolores (1951), working with a model, around 1930." },
		credit: "Archivo de la Cofradía",
	},
	dibujoCapillaDolores1929: {
		src: dibujoCapillaDolores1929Src,
		fit: "contain",
		alt: { es: "Dibujo a plumilla de la capilla de los Dolores de Belluga", en: "Pen drawing of Belluga's Chapel of the Dolores" },
		caption: { es: "Dibujo a plumilla de Garrido del Castillo (1929) de la capilla de los Dolores de Belluga, publicado en 1930. Es la única vista detallada que se conoce.", en: "Pen drawing by Garrido del Castillo (1929) of Belluga's Chapel of the Dolores, published in 1930. It is the only detailed view known." },
		credit: "Dibujo de Garrido del Castillo; López-Guadalupe, Imafronte 17 (CC BY-SA 4.0)",
	},
	capillaDoloresInterior: {
		src: capillaDoloresInteriorSrc,
		alt: { es: "Interior de la capilla de los Dolores de Belluga antes de 1936", en: "Interior of Belluga's Chapel of the Dolores before 1936" },
		caption: { es: "Interior de la capilla de los Dolores antes de 1936: retablo romano de columnas salomónicas y reja.", en: "Interior of the Chapel of the Dolores before 1936: Roman altarpiece with Solomonic columns, and iron grille." },
		credit: "Archivo de la Cofradía",
	},
	capillaDoloresLienzoMater: {
		src: capillaDoloresLienzoMaterSrc,
		focus: "center 35%",
		alt: { es: "Lienzo italiano de la Mater Dolorosa de la capilla de los Dolores", en: "Italian canvas of the Mater Dolorosa from the Chapel of the Dolores" },
		caption: { es: "Lienzo italiano de la Mater Dolorosa que Belluga envió desde Roma y que presidía la capilla (llegada en 1737).", en: "Italian canvas of the Mater Dolorosa that Belluga sent from Rome and that presided over the chapel (arrived in 1737)." },
		credit: "Archivo de la Cofradía",
	},
	capillaDoloresReconstruccion: {
		src: capillaDoloresReconstruccionSrc,
		alt: { es: "Esquema de la disposición de cuadros y reliquias de la capilla según el inventario de 1737", en: "Diagram of the arrangement of paintings and relics in the chapel according to the 1737 inventory" },
		caption: { es: "Esquema moderno que reconstruye la disposición de cuadros y reliquias de la capilla según el inventario de 1737.", en: "Modern diagram reconstructing the arrangement of paintings and relics in the chapel according to the 1737 inventory." },
		credit: "López-Guadalupe, Imafronte 17 (CC BY-SA 4.0)",
	},
	iglesiaMayorExteriorAntes1938: {
		src: iglesiaMayorExteriorAntes1938Src,
		alt: { es: "Exterior de la Iglesia Mayor y la plaza antes de 1938", en: "Exterior of the Iglesia Mayor and the square before 1938" },
		caption: { es: "Exterior de la Iglesia Mayor y la plaza antes de 1938.", en: "Exterior of the Iglesia Mayor and the square before 1938." },
		credit: "López-Guadalupe, Imafronte 17 (CC BY-SA 4.0)",
	},
	iglesiaMayorLinterna1930: {
		src: iglesiaMayorLinterna1930Src,
		alt: { es: "Iglesia Mayor con la linterna de la capilla de los Dolores a la derecha", en: "The Iglesia Mayor with the lantern of the Chapel of the Dolores on the right" },
		caption: { es: "Iglesia Mayor hacia 1930. A la derecha, la linterna de la capilla de los Dolores.", en: "The Iglesia Mayor around 1930. On the right, the lantern of the Chapel of the Dolores." },
		credit: "Archivo de la Cofradía",
	},
	planoPrimeraIglesiaMayor: {
		src: planoPrimeraIglesiaMayorSrc,
		alt: { es: "Plano manuscrito de la primera construcción de la Iglesia Mayor, con su nave y capillas laterales", en: "Manuscript plan of the first building of the Iglesia Mayor, with its nave and side chapels" },
		caption: { es: "Plano de la primera construcción de la Iglesia Mayor, siglo XVII. Muestra la nave con sus capillas laterales entre los contrafuertes, antes del crucero. Lleva la firma de Ambrosio de Vico, autor de la nave de crucero (1604).", en: "Plan of the first building of the Iglesia Mayor, seventeenth century. It shows the nave with its side chapels between the buttresses, before the transept. It bears the signature of Ambrosio de Vico, architect of the transept (1604)." },
		credit: "Reproducción en El Faro de Motril, según Manuel Domínguez García (2023)",
	},
	interiorIglesiaMayor1960: {
		src: interiorIglesiaMayor1960Src,
		alt: { es: "Interior de la Iglesia Mayor hacia el altar mayor en los años sesenta", en: "Interior of the Iglesia Mayor looking towards the high altar in the 1960s" },
		caption: { es: "Interior de la Iglesia Mayor en los años sesenta: retablo mayor de José Santiesteban con la Anunciación y el Buen Pastor, manifestador de Eduardo Espinosa Cuadros y presbiterio elevado sobre gradas.", en: "Interior of the Iglesia Mayor in the 1960s: José Santiesteban’s high altarpiece with the Annunciation and the Good Shepherd, Eduardo Espinosa Cuadros’s monstrance throne and the sanctuary raised on steps." },
		credit: "Francisco Posadas Chinchilla, Cuadernos de Arte de la Universidad de Granada (2014)",
	},
	anunciacionArango: {
		src: anunciacionArangoSrc,
		alt: { es: "Lienzo de la Anunciación: la Virgen recibe al arcángel Gabriel bajo la paloma del Espíritu Santo", en: "Painting of the Annunciation: the Virgin receives the Archangel Gabriel beneath the dove of the Holy Spirit" },
		caption: { es: "La Anunciación, de José María de Arango (1816), que preside el retablo mayor desde 1950.", en: "The Annunciation by José María de Arango (1816), which has presided over the high altarpiece since 1950." },
		credit: "Fotografía de José Marín Herrera, publicada por Francisco Posadas Chinchilla (2014)",
	},
	iglesiaMayorNaveActual: {
		src: iglesiaMayorNaveActualSrc,
		alt: { es: "Nave central de la Iglesia Mayor hacia el crucero, con arcos diafragma apuntados", en: "Central nave of the Iglesia Mayor towards the transept, with pointed diaphragm arches" },
		caption: { es: "La nave central hoy, con sus arcos diafragma apuntados, abierta al crucero de Ambrosio de Vico.", en: "The central nave today, with its pointed diaphragm arches, opening onto Ambrosio de Vico’s transept." },
		credit: "Archivo de la Cofradía",
	},
	iglesiaMayorAltarMayorActual: {
		src: iglesiaMayorAltarMayorActualSrc,
		alt: { es: "Altar mayor de la Iglesia Mayor con el retablo de la Anunciación", en: "High altar of the Iglesia Mayor with the Annunciation altarpiece" },
		caption: { es: "El altar mayor en la actualidad, con el lienzo de la Anunciación y el Cristo de la Buena Muerte.", en: "The high altar today, with the Annunciation and the Cristo de la Buena Muerte." },
		credit: "Archivo de la Cofradía",
	},
	iglesiaMayorPlazaArmas: {
		src: iglesiaMayorPlazaArmasSrc,
		alt: { es: "Plaza de armas junto a la Iglesia Mayor con el baluarte de la torre de la Vela", en: "Parade ground beside the Iglesia Mayor with the bastion of the torre de la Vela" },
		caption: { es: "La plaza de armas rehabilitada, junto al baluarte de la torre de la Vela.", en: "The restored parade ground beside the bastion of the torre de la Vela." },
		credit: "Rafael Moreno, Asociación Española de Amigos de los Castillos",
	},
	iglesiaMayorMatacanes: {
		src: iglesiaMayorMatacanesSrc,
		alt: { es: "Ménsulas de los matacanes sobre una puerta de la Iglesia Mayor", en: "Corbels of the machicolations above a door of the Iglesia Mayor" },
		caption: { es: "Ménsulas de los matacanes que defendían las puertas de la iglesia-fortaleza.", en: "Corbels of the machicolations that defended the doors of the fortress church." },
		credit: "Blog Ciencias Sociales, Naturales y Plástica (2016)",
	},
	iglesiaMayorPanelFortaleza: {
		src: iglesiaMayorPanelFortalezaSrc,
		alt: { es: "Panel con la planta hipotética de la iglesia-fortaleza y sus fases defensivas", en: "Panel with the hypothetical plan of the fortress church and its defensive phases" },
		caption: { es: "Panel interpretativo de la plaza de armas con la planta de la iglesia-fortaleza y sus fases defensivas del siglo XVI.", en: "Interpretive panel at the parade ground showing the plan of the fortress church and its sixteenth-century defensive phases." },
		credit: "Blog Ciencias Sociales, Naturales y Plástica (2016)",
	},
	plantaIglesiaMayor1937: {
		src: plantaIglesiaMayor1937Src,
		alt: { es: "Planta de la Iglesia Mayor en 1937 con sus capillas", en: "Floor plan of the Iglesia Mayor in 1937 with its chapels" },
		caption: { es: "Planta de la Iglesia Mayor en 1937. Señala la capilla de la Virgen de los Dolores, la de Nuestra Señora de la Soledad y el altar del Santo Entierro.", en: "Floor plan of the Iglesia Mayor in 1937. It marks the chapel of the Virgen de los Dolores, that of Nuestra Señora de la Soledad and the altar of the Santo Entierro." },
		credit: "López-Guadalupe, Imafronte 17 (CC BY-SA 4.0), según Domingo López Fernández",
	},
	iglesiaTrasExplosion1938: {
		src: iglesiaTrasExplosion1938Src,
		alt: { es: "El templo tras la explosión del polvorín de la cripta de la capilla de los Dolores", en: "The church after the explosion of the powder store in the crypt of the Chapel of the Dolores" },
		caption: { es: "El templo tras la explosión del polvorín instalado en la cripta de la capilla de los Dolores, 1938.", en: "The church after the explosion of the powder store installed in the crypt of the Chapel of the Dolores, 1938." },
		credit: "Archivo de la Cofradía",
	},
	crucero1938: {
		src: crucero1938Src,
		alt: { es: "Crucero y capillas del lado derecho tras la explosión", en: "Transept and right-hand chapels after the explosion" },
		caption: { es: "Crucero y capillas del lado derecho de la Iglesia Mayor tras la explosión, 1938.", en: "Transept and right-hand chapels of the Iglesia Mayor after the explosion, 1938." },
		credit: "López-Guadalupe, Imafronte 17 (CC BY-SA 4.0)",
	},
	causaGeneralPerdidas: {
		src: causaGeneralPerdidasSrc,
		alt: { es: "Fragmento del Estado n.º 3 de Motril sobre pérdidas de patrimonio religioso", en: "Excerpt of Motril's \"Estado n.º 3\" on losses of religious heritage" },
		caption: { es: "Fragmento del \"Estado n.º 3\" de Motril sobre pérdidas de patrimonio religioso, posguerra.", en: "Excerpt of Motril's \"Estado n.º 3\" on losses of religious heritage, post-war period." },
		credit: "Archivo Histórico Nacional, FC-Causa General, 1042, exp. 52; reproducido en Cuadernos de Arte UGR (2024)",
	},
	salvadorHuertasComunion: {
		src: salvadorHuertasComunionSrc,
		alt: { es: "Salvador Huertas Baena rodeado de niñas vestidas de Primera Comunión", en: "Salvador Huertas Baena surrounded by girls dressed for their First Communion" },
		caption: { es: "El sacerdote Salvador Huertas Baena con niñas de Primera Comunión.", en: "Father Salvador Huertas Baena with girls celebrating their First Communion." },
		credit: "Autor de la fotografía no identificado.",
	},
	destruccionInterior1: {
		src: destruccionInterior1Src,
		alt: { es: "Muros y arcos de la Iglesia Mayor destruidos tras la explosión de 1938", en: "Walls and arches of the Iglesia Mayor destroyed by the explosion of 1938" },
		caption: { es: "Los muros y arcos de la Iglesia Mayor tras la explosión del polvorín de 1938.", en: "The walls and arches of the Iglesia Mayor after the ammunition store explosion of 1938." },
		credit: "Archivo General de la Administración, Alcalá de Henares. Autor de la fotografía no identificado.",
	},
	destruccionInterior2: {
		src: destruccionInterior2Src,
		alt: { es: "Bóveda y muros arruinados de la Iglesia Mayor, con vistas al exterior", en: "Ruined vault and walls of the Iglesia Mayor, looking towards the exterior" },
		caption: { es: "La iglesia abierta al exterior por la destrucción de sus bóvedas y muros en 1938.", en: "The church exposed to the outside following the destruction of its vaults and walls in 1938." },
		credit: "Archivo General de la Administración, Alcalá de Henares. Autor de la fotografía no identificado.",
	},
	fachadaNorteHistorica: {
		src: fachadaNorteHistoricaSrc,
		alt: { es: "Fachada norte de la Iglesia Mayor de Motril y capilla del Sagrado Corazón de Jesús", en: "North façade of the Iglesia Mayor of Motril and chapel of the Sacred Heart of Jesus" },
		caption: { es: "Fachada norte de la Iglesia Mayor y capilla del Sagrado Corazón de Jesús. Fotografía sin fecha confirmada.", en: "North façade of the Iglesia Mayor and chapel of the Sacred Heart of Jesus. Photograph of unconfirmed date." },
		credit: "Autor de la fotografía no identificado.",
	},
	iglesiaExteriorHistorico: {
		src: iglesiaExteriorHistoricoSrc,
		alt: { es: "Fachada histórica de la Iglesia Mayor de Motril desde la plaza", en: "Historical façade of the Iglesia Mayor of Motril seen from the square" },
		caption: { es: "La Iglesia Mayor de la Encarnación antes de la Guerra Civil, vista desde la plaza.", en: "The Iglesia Mayor de la Encarnación before the Spanish Civil War, seen from the square." },
		credit: "Archivo de la Cofradía. Autor de la fotografía no identificado.",
	},
	altarMayorHistorico: {
		src: altarMayorHistoricoSrc,
		alt: { es: "Antiguo altar mayor y retablo de la Iglesia Mayor de Motril", en: "Former high altar and altarpiece of the Iglesia Mayor of Motril" },
		caption: { es: "El antiguo altar mayor de la Iglesia Mayor de la Encarnación, antes de la Guerra Civil.", en: "The former high altar of the Iglesia Mayor de la Encarnación, before the Spanish Civil War." },
		credit: "Archivo de la Cofradía. Autor de la fotografía no identificado.",
	},
	organoHistorico: {
		src: organoHistoricoSrc,
		alt: { es: "Antiguo órgano de la Iglesia Mayor de la Encarnación de Motril", en: "Former organ of the Iglesia Mayor de la Encarnación in Motril" },
		caption: { es: "El órgano desaparecido de la Iglesia Mayor de la Encarnación. Fotografía histórica sin fecha confirmada.", en: "The lost organ of the Iglesia Mayor de la Encarnación. Historical photograph, date unconfirmed." },
		credit: "Paisajes sonoros históricos · Juan Ruiz Jiménez. Artículo de 2019, CC BY-NC 4.0; autor de la fotografía no indicado.",
	},
	retabloNazarenoHistorico: {
		src: retabloNazarenoHistoricoSrc,
		alt: { es: "Retablo desaparecido de Jesús Nazareno en la Iglesia Mayor de Motril", en: "Lost altarpiece of Jesús Nazareno in the Iglesia Mayor of Motril" },
		caption: { es: "El retablo de Jesús Nazareno en la Iglesia Mayor, desaparecido en 1936. Fotografía anterior a su destrucción.", en: "The altarpiece of Jesús Nazareno in the Iglesia Mayor, lost in 1936. Photograph taken before its destruction." },
		credit: "Reproducida en J. J. López-Guadalupe, Imafronte 17, p. 101, fig. 18 (CC BY-SA 4.0). Autor de la fotografía no indicado.",
	},
	iglesiaInteriorArchivo: {
		src: iglesiaInteriorArchivoSrc,
		alt: { es: "Interior histórico de la Iglesia Mayor, con escombros y muros desprovistos de retablos", en: "Historical interior of the Iglesia Mayor, with debris and walls stripped of altarpieces" },
		caption: { es: "Interior de la Iglesia Mayor. Archivo del Patronato de la Alhambra y Generalife, F-13637. Fotografía sin fecha confirmada.", en: "Interior of the Iglesia Mayor. Archive of the Patronato de la Alhambra y Generalife, F-13637. Date unconfirmed." },
		credit: "Archivo del Patronato de la Alhambra y Generalife (APAG), F-13637. Autor no identificado.",
	},
	iglesiaPlazaEspana: {
		src: iglesiaPlazaEspanaSrc,
		alt: { es: "Iglesia Mayor de la Encarnación y Ayuntamiento desde la plaza de España", en: "Iglesia Mayor de la Encarnación and town hall from Plaza de España" },
		caption: { es: "La Iglesia Mayor de la Encarnación desde la plaza de España, junto al Ayuntamiento de Motril.", en: "The Iglesia Mayor de la Encarnación from Plaza de España, beside Motril town hall." },
		credit: "Fotografía: Zarateman, Wikimedia Commons (CC0)",
	},
	iglesiaMayorExterior: {
		src: iglesiaMayorExteriorSrc,
		alt: { es: "Exterior actual de la Iglesia Mayor de la Encarnación de Motril", en: "Present-day exterior of the Iglesia Mayor de la Encarnación in Motril" },
		caption: { es: "Exterior de la Iglesia Mayor de Nuestra Señora de la Encarnación, sede canónica de la cofradía.", en: "Exterior of the Iglesia Mayor de Nuestra Señora de la Encarnación, the brotherhood's canonical seat." },
		credit: "Fotografía: Zarateman, Wikimedia Commons (CC0)",
	},
	iglesiaMayorExterior2025: {
		src: iglesiaMayorExterior2025Src,
		alt: { es: "Exterior de la Iglesia Mayor de Motril en diciembre de 2025", en: "Exterior of the Iglesia Mayor in Motril, December 2025" },
		caption: { es: "Exterior de la Iglesia Mayor de la Encarnación, diciembre de 2025.", en: "Exterior of the Iglesia Mayor de la Encarnación, December 2025." },
		credit: "Fotografía: Đuro Jiří, Wikimedia Commons (CC BY-SA 4.0)",
	},
	grabadoBelluga: {
		src: grabadoBellugaSrc,
		alt: { es: "Grabado del cardenal Belluga", en: "Engraving of Cardinal Belluga" },
		caption: { es: "Grabado del cardenal Belluga, de Miguel de Sorello, hacia 1740.", en: "Engraving of Cardinal Belluga by Miguel de Sorello, around 1740." },
		credit: "Miguel de Sorello. Reproducción: F. Posadas Chinchilla, blog \"Cardenal Belluga y Moncada\" (CC BY-NC-ND 3.0)",
	},
	retratoBelluga1762: {
		src: retratoBelluga1762Src,
		focus: "center 25%",
		alt: { es: "Retrato póstumo del cardenal Belluga", en: "Posthumous portrait of Cardinal Belluga" },
		caption: { es: "Retrato póstumo del cardenal Belluga, por Paulino Pedemonte (1762). Palacio Episcopal de Murcia.", en: "Posthumous portrait of Cardinal Belluga by Paulino Pedemonte (1762). Bishop's Palace, Murcia." },
		credit: "Paulino Pedemonte, vía Wikimedia Commons (dominio público)",
	},
	escudoBelluga: {
		src: escudoBellugaSrc,
		alt: { es: "Escudo cardenalicio de Belluga: cruz y corazón atravesado por siete espadas", en: "Cardinal Belluga's coat of arms: cross and heart pierced by seven swords" },
		caption: { es: "Reconstrucción a color del escudo de Belluga: campo de púrpura, cruz de sinople y corazón de gules atravesado por siete espadas, alusivo a la cruz y a los Siete Dolores.", en: "Colour reconstruction of Belluga's coat of arms: purple field, green cross and red heart pierced by seven swords, alluding to the cross and the Seven Sorrows." },
		credit: "Larrosa Gil, GeoGraphos 15, fig. 5 (CC BY-NC-SA 4.0)",
	},
	laudatioGaleotti1743: {
		src: laudatioGaleotti1743Src,
		alt: { es: "Portada de la Laudatio funebris de Nicolò Galeotti", en: "Title page of Nicolò Galeotti's Laudatio funebris" },
		caption: { es: "Portada de la Laudatio funebris de Nicolò Galeotti, S. I. (Roma, 1743).", en: "Title page of the Laudatio funebris by Nicolò Galeotti, S.J. (Rome, 1743)." },
		credit: "Reproducción: F. Posadas Chinchilla, blog \"Cardenal Belluga y Moncada\"",
	},
	oracionFunebreBelluga1743: {
		src: oracionFunebreBelluga1743Src,
		alt: { es: "Portada de la oración fúnebre por Belluga pronunciada en el convento de la Victoria de Motril", en: "Title page of the funeral oration for Belluga delivered at the convent of La Victoria in Motril" },
		caption: { es: "Portada de la oración fúnebre de Martín García, S. I., por las honras celebradas en el convento de la Victoria de Motril (10 de mayo de 1743).", en: "Title page of the funeral oration by Martín García, S.J., for the memorial services held at the convent of La Victoria in Motril (10 May 1743)." },
		credit: "Biblioteca Valenciana Digital (dominio público)",
	},
	sermonExequiasBelluga1743: {
		src: sermonExequiasBelluga1743Src,
		alt: { es: "Portada del sermón de las exequias de Belluga en la capilla de los Dolores de Motril", en: "Title page of the sermon for Belluga's funeral rites in the Chapel of the Dolores in Motril" },
		caption: { es: "Portada del sermón de Luis López Guixarro en las exequias celebradas en la nueva capilla de los Dolores (28 de junio de 1743; impreso en Granada, 1744).", en: "Title page of Luis López Guixarro's sermon at the funeral rites held in the new Chapel of the Dolores (28 June 1743; printed in Granada, 1744)." },
		credit: "Reproducción: F. Posadas Chinchilla, blog \"Cardenal Belluga y Moncada\"",
	},
	oracionFunebreMurcia1743: {
		src: oracionFunebreMurcia1743Src,
		alt: { es: "Portada de la oración fúnebre por Belluga predicada en el Oratorio de Murcia", en: "Title page of the funeral oration for Belluga delivered at the Oratory of Murcia" },
		caption: { es: "Portada de la oración fúnebre de Joseph Molero Albacete en las honras del Oratorio de Murcia (19 de julio de 1743).", en: "Title page of Joseph Molero Albacete's funeral oration at the memorial services of the Oratory of Murcia (19 July 1743)." },
		credit: "Reproducción: F. Posadas Chinchilla, blog \"Cardenal Belluga y Moncada\"",
	},
	tumuloBelluga1743: {
		src: tumuloBelluga1743Src,
		alt: { es: "Dibujo a lápiz que recrea el túmulo de las exequias de Belluga ante la capilla de los Dolores", en: "Pencil drawing recreating the catafalque for Belluga's funeral rites before the Chapel of Our Lady of Sorrows" },
		caption: { es: "Recreación ideal moderna del túmulo levantado ante la Real Capilla de los Dolores para las exequias del 28 de junio de 1743, dibujada a partir de la descripción del sermón impreso.", en: "Modern idealised recreation of the catafalque raised before the Royal Chapel of Our Lady of Sorrows for the funeral rites of 28 June 1743, drawn from the description in the printed sermon." },
		credit: "F. Posadas Chinchilla, \"Solemne túmulo en la parroquial de Motril\", blog \"Eminentísimo Belluga\" (2010; CC BY-NC-ND 3.0)",
	},
	planoFundacionesMotril: {
		src: planoFundacionesMotrilSrc,
		alt: { es: "Plano manuscrito del siglo XVIII con los edificios de las fundaciones de Belluga en Motril", en: "Eighteenth-century manuscript plan of the buildings of Belluga's foundations in Motril" },
		caption: { es: "Plano general de los edificios de las fundaciones de Belluga en Motril, segunda mitad del siglo XVIII. A la izquierda, la explicación de cada dependencia.", en: "General plan of the buildings of Belluga's foundations in Motril, second half of the eighteenth century. On the left, the key to each room." },
		credit: "Archivo Histórico Nacional (Archivos Estatales); reproducción en El Faro de Motril (2022)",
	},
	planoFundacionesSeminario: {
		src: planoFundacionesSeminarioSrc,
		alt: { es: "Detalle del plano: casa de los Herrera y Seminario de San José", en: "Detail of the plan: the Herrera house and the Seminary of Saint Joseph" },
		caption: { es: "Detalle: la casa de los Herrera y el Seminario de San José, junto al camino del santuario de la Virgen de la Cabeza.", en: "Detail: the Herrera house and the Seminary of Saint Joseph, beside the road to the sanctuary of the Virgen de la Cabeza." },
		credit: "Archivo Histórico Nacional (Archivos Estatales); reproducción en El Faro de Motril (2022)",
	},
	planoFundacionesColegio: {
		src: planoFundacionesColegioSrc,
		alt: { es: "Detalle del plano: colegio de San Luis Gonzaga", en: "Detail of the plan: the College of Saint Aloysius Gonzaga" },
		caption: { es: "Detalle: el colegio de la Compañía de Jesús bajo la advocación de San Luis Gonzaga, en las casas de Juan de Aguilar.", en: "Detail: the Jesuit college dedicated to Saint Aloysius Gonzaga, in the houses of Juan de Aguilar." },
		credit: "Archivo Histórico Nacional (Archivos Estatales); reproducción en El Faro de Motril (2022)",
	},
	planoFundacionesMeson: {
		src: planoFundacionesMesonSrc,
		alt: { es: "Detalle del plano: mesón, almacén y casa de blanqueo de azúcar", en: "Detail of the plan: inn, warehouse and sugar-bleaching house" },
		caption: { es: "Detalle: el mesón de Castil de Ferro, el almacén y la casa de blanqueo de azúcar.", en: "Detail: the Castil de Ferro inn, the warehouse and the sugar-bleaching house." },
		credit: "Archivo Histórico Nacional (Archivos Estatales); reproducción en El Faro de Motril (2022)",
	},
	monumentoBelluga: {
		src: monumentoBellugaSrc,
		alt: { es: "Monumento al cardenal Belluga en Motril", en: "Monument to Cardinal Belluga in Motril" },
		caption: { es: "Monumento al cardenal Belluga en Motril.", en: "Monument to Cardinal Belluga in Motril." },
		credit: "Fotografía: Zarateman, Wikimedia Commons (CC0)",
	},
	retratoEscolano: {
		src: retratoEscolanoSrc,
		alt: { es: "Retrato del arzobispo Diego Escolano y Ledesma", en: "Portrait of Archbishop Diego Escolano y Ledesma" },
		caption: { es: "Diego Escolano y Ledesma, arzobispo de Granada (1668-1672), que fundó la congregación servita de Motril. Atribuido a Pedro de Moya.", en: "Diego Escolano y Ledesma, Archbishop of Granada (1668-1672), who founded the Servite congregation of Motril. Attributed to Pedro de Moya." },
		credit: "Atribuido a Pedro de Moya, vía Wikimedia Commons (dominio público)",
	},
	escudoEscolano: {
		src: escudoEscolanoSrc,
		alt: { es: "Escudo del arzobispo Diego Escolano", en: "Coat of arms of Archbishop Diego Escolano" },
		caption: { es: "Escudo del arzobispo Diego Escolano y Ledesma.", en: "Coat of arms of Archbishop Diego Escolano y Ledesma." },
		credit: "Macucal, Wikimedia Commons (CC BY-SA 3.0)",
	},
	exordioEscolanoPortada1671: {
		src: exordioEscolanoPortada1671Src,
		focus: "top",
		alt: { es: "Portada del Exordio de la Orden de los Siervos de María Santíssima", en: "Title page of the Exordio de la Orden de los Siervos de María Santíssima" },
		caption: { es: "Portada del Exordio de la Orden de los Siervos de María Santíssima (Granada, Imprenta Real de Francisco de Ochoa, 1671).", en: "Title page of the Exordio de la Orden de los Siervos de María Santíssima (Granada, Imprenta Real de Francisco de Ochoa, 1671)." },
		credit: "Biblioteca de la Universidad de Sevilla, A 054/018 (dominio público)",
	},
	exordioEscolanoF85v: {
		src: exordioEscolanoF85vSrc,
		alt: { es: "Folio 85v del Exordio, que cita las congregaciones servitas, entre ellas la de Motril", en: "Folio 85v of the Exordio, which lists the Servite congregations, including Motril's" },
		caption: { es: "Folio 85v del Exordio (1671), que cita las congregaciones de Barcelona, Segovia, Granada, Motril, Loxa y Alhama.", en: "Folio 85v of the Exordio (1671), listing the congregations of Barcelona, Segovia, Granada, Motril, Loxa and Alhama." },
		credit: "Biblioteca de la Universidad de Sevilla, A 054/018 (dominio público)",
	},
	exordioEscolanoF117r: {
		src: exordioEscolanoF117rSrc,
		alt: { es: "Folio 117r del Exordio con las congregaciones fundadas, entre ellas la de Motril", en: "Folio 117r of the Exordio with the congregations founded, including Motril's" },
		caption: { es: "Folio 117r del Exordio (1671): \"Congregaciones que hemos fundado en Segovia, Granada, Motril, Loxa y Alhama\" y comienzo del Manual.", en: "Folio 117r of the Exordio (1671): the list of congregations founded in Segovia, Granada, Motril, Loxa and Alhama, and the beginning of the Manual." },
		credit: "Biblioteca de la Universidad de Sevilla, A 054/018 (dominio público)",
	},
	revistaAlmeria1912: {
		src: revistaAlmeria1912Src,
		alt: { es: "Artículo \"Opiniones sobre Sexi. Belluga\" de J. Ortiz del Barco, Revista de la Sociedad de Estudios Almerienses", en: "Article \"Opiniones sobre Sexi. Belluga\" by J. Ortiz del Barco, Revista de la Sociedad de Estudios Almerienses" },
		caption: { es: "Artículo de J. Ortiz del Barco (marzo de 1912). Sus notas citan las letras de agregación a San Juan de Letrán (28 de enero de 1740) y el rescripto de la Cofradía de los Dolores (20 de enero de 1740).", en: "Article by J. Ortiz del Barco (March 1912). Its notes cite the letters of aggregation to St John Lateran (28 January 1740) and the rescript of the Cofradía de los Dolores (20 January 1740)." },
		credit: "Revista de la Sociedad de Estudios Almerienses, t. III; Biblioteca de la Diputación de Almería (dominio público)",
	},
	partituraReinaEncarnacion: {
		src: partituraReinaEncarnacionSrc,
		alt: { es: "Primera página del guion en Do de la marcha \"Reina de la Encarnación\"", en: "First page of the conductor's score in C of the march \"Reina de la Encarnación\"" },
		caption: { es: "Primera página del guion de \"Reina de la Encarnación\", dedicada a Nuestra Señora de los Dolores de Motril. Música de Juan J. Catón Guillén; arreglos e instrumentación de A. Javier Romero Alonso.", en: "First page of the score of \"Reina de la Encarnación\", dedicated to Nuestra Señora de los Dolores of Motril. Music by Juan J. Catón Guillén; arrangement and scoring by A. Javier Romero Alonso." },
		credit: "Archivo de la Cofradía",
	},
	partituraTusDolorosas: {
		src: partituraTusDolorosasSrc,
		alt: { es: "Primera página de la partitura de la marcha fúnebre \"Tus Dolorosas Lágrimas en el Sepulcro\"", en: "First page of the score of the funeral march \"Tus Dolorosas Lágrimas en el Sepulcro\"" },
		caption: { es: "Primera página de la partitura de \"Tus Dolorosas Lágrimas en el Sepulcro\", marcha fúnebre de Mario Iglesias Sánchez (2024).", en: "First page of the score of \"Tus Dolorosas Lágrimas en el Sepulcro\", funeral march by Mario Iglesias Sánchez (2024)." },
		credit: "© Mario Iglesias Sánchez, 2024. Archivo de la Cofradía",
	},
} satisfies Record<string, ImageEntry>;

export type ImageKey = keyof typeof images;

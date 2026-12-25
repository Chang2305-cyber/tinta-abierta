/* =========================================================
   TINTA ABIERTA — Datos de ejemplo
   Todo el contenido de la página vive en este archivo.
   Para publicar una obra nueva, copia una de las obras de ejemplo,
   cambia sus datos y guarda el archivo.
   Los autores y obras de ejemplo son ficticios, salvo Heberto Chang y su poemario.
   ========================================================= */

const CONFIG = {
  nombreSitio: "Tinta Abierta",
  // Correo donde llegan los mensajes de contacto y los envíos de obras.
  correoContacto: "hebertojosuechangsilva@gmail.com"
};

/* ---------- AUTORES ---------- */
const AUTORES = [
  {
    id: "heberto-chang", nombre: "Heberto Chang", iniciales: "HC", color: "color-vino",
    fundador: true, seguidores: 0, generos: "Poesía y prosa",
    bio: "Soy Heberto Chang, un escritor principiante, pero amo la escritura. Esta página está creada para ser un espacio donde apreciar el arte que hay detrás de cada palabra, de cada pensamiento y de cada sentimiento que se transmite a través de un verso.",
    insignias: ["Fundador"]
  },
  {
    id: "lucia-ferrer", nombre: "Lucía Ferrer", iniciales: "LF", color: "color-azul",
    seguidores: 842, generos: "Poesía",
    bio: "Bibliotecaria de día y poeta de madrugada. Escribe sobre la memoria, el mar y las cosas pequeñas que nadie mira.",
    insignias: ["Primer escrito", "10 publicaciones"]
  },
  {
    id: "tomas-aranda", nombre: "Tomás Aranda", iniciales: "TA", color: "color-sepia",
    seguidores: 1210, generos: "Microrrelato y cuento", autorDelMes: true,
    bio: "Escribe historias que caben en un suspiro. Cree que todo relato empieza con un objeto fuera de lugar.",
    insignias: ["Primer escrito", "Autor del mes"]
  },
  {
    id: "ines-valdivia", nombre: "Inés Valdivia", iniciales: "IV", color: "color-musgo",
    seguidores: 530, generos: "Novela y ensayo breve",
    bio: "Profesora de literatura. Trabaja en su primera novela, que publica aquí capítulo a capítulo.",
    insignias: ["Primer escrito", "Lectora constante"]
  },
  {
    id: "mateo-rios", nombre: "Mateo Ríos", iniciales: "MR", color: "color-azul",
    seguidores: 377, generos: "Frases y aforismos",
    bio: "Colecciona frases como otros coleccionan piedras: las que le caben en el bolsillo.",
    insignias: ["Primer escrito"]
  }
];

/* ---------- OBRAS ----------
   tipo: "poema" | "escrito" | "frase" | "libro"
   texto: los saltos de línea (\n) se respetan como versos.
   En "escrito", un párrafo vacío (\n\n) separa párrafos. */
const OBRAS = [
  /* ===== Obra de Heberto Chang (poemario en 5 partes, 14 poemas) =====
     "formato: verso" respeta los saltos de línea en cada capítulo. */
  {
    "id": "desde-que-te-fuiste",
    "tipo": "libro",
    "formato": "verso",
    "titulo": "Desde que te fuiste hasta que te encuentre",
    "autor": "heberto-chang",
    "fecha": "2026-12-25",
    "etiquetas": [
      "amor",
      "ausencia",
      "memoria",
      "poesía"
    ],
    "descripcion": "Poemario en cinco partes: un primer amor nacido en los pasillos de la secundaria, un error que no se pudo deshacer y la espera de volver a encontrarse.",
    "lecturas": 0,
    "reacciones": {
      "conmovio": 0,
      "inspiro": 0,
      "encanta": 0
    },
    "color": "color-vino",
    "capitulos": [
      {
        "parte": "Parte I — El origen y la gracia",
        "titulo": "El día que te conocí",
        "texto": "Aún recuerdo aquel pasillo viejo,\nlas risas jóvenes rompiendo el silencio,\nlos cuadernos llenos de sueños pequeños\ny mis ojos perdidos... hasta encontrarte a ti\nen medio del tiempo.\n\nFue en secundaria, cuando el mundo era inmenso,\ncuando amar parecía un invento imposible,\npero bastó una mirada tuya\npara volver eterno un instante tan simple.\n\nLlevabas la luz tranquila en la sonrisa,\ncomo quien no sabe el poder que posee,\ny en tu manera de hablar tan serena\nhabía una paz que aún mi alma no comprende.\n\nEl día que te conocí\nel ruido del mundo dejó de importarme,\nporque entre tantas personas y tantos caminos,\nsentí que mis ojos acababan de hallarte."
      },
      {
        "parte": "Parte I — El origen y la gracia",
        "titulo": "Tu belleza y tu luz",
        "texto": "Tenías esa belleza que no se explica,\nla que no depende de espejos ni de adornos,\nporque eras hermosa incluso en silencio,\nincluso distraída, incluso soñando sola en el fondo.\n\nTus ojos guardaban universos enteros,\ntu cabello danzaba con el viento despacio,\ny tu voz... Dios mío, tu voz tan dulce\nhacía parecer más pequeño el cansancio.\n\nPero no fue solo tu belleza la que me venció aquella mañana;\nfue tu inteligencia brillando en cada palabra,\nla manera en que resolvías la vida sonriendo,\ncomo si dentro de ti existiera magia.\n\nEras creativa como una tarde de lluvia,\nsegura de ti misma aunque el mundo dudara,\ny yo admiraba en secreto tu fuerza\nmientras fingía que mi corazón no temblaba."
      },
      {
        "parte": "Parte I — El origen y la gracia",
        "titulo": "El paso de las estaciones",
        "texto": "A veces pienso que nunca te dije\ntodo lo que provocabas en mi alma,\nque nunca supiste que tus pasos por el aula\ndejaban mi corazón sin calma.\n\nPorque mientras otros miraban el reloj esperando irse,\nyo esperaba cualquier excusa para verte,\npara escuchar tu risa una vez más\ny sentir que la vida tenía suerte.\n\nY aunque los años pasaron despacio,\naunque la vida cambió de estaciones,\ntodavía guardo aquel recuerdo intacto\ncomo quien protege sus más sinceros amores.\n\nPorque hay personas que llegan y se van,\ny hay otras que se vuelven eternas sin quererlo,\ny tú... tú te quedaste viviendo en mi memoria\ndesde aquel día hermoso en que pude conocerte."
      },
      {
        "parte": "Parte I — El origen y la gracia",
        "titulo": "Amor a primera vista",
        "texto": "Tal vez nunca vuelva a existir\nuna sensación tan pura y tan perfecta,\ncomo aquella tarde de secundaria\ncuando descubrí que el amor sí tenía tu nombre... y tu esencia.\n\nRecuerdo el día que te conocí: fue el día más hermoso de mi vida, fue un precioso regalo conocerte; el destino me dio la más grande definición de amor a primera vista. Y ahora que te fuiste, recuerdo la primera vez que te conocí, y me aferro a ese recuerdo como un hombre que se ahoga se aferra a su poco oxígeno."
      },
      {
        "parte": "Parte II — El umbral y la retirada",
        "titulo": "El eco de mi error",
        "texto": "Te fuiste en un segundo, en una mala palabra,\nen una frase torpe que aún mi pecho desgarra.\nNo fue falta de amor, ni ausencia de querer;\nfue un error tan humano... que no supe detener.\n\nTu mirada pedía un gesto diferente,\ny yo, ciego de orgullo, respondí inconsciente.\nNo medí el silencio que vino después,\nni el peso infinito de aquel «ya no es».\n\nHoy cargo en mis manos lo que no dije bien,\nlas letras que hirieron lo que amaba también,\ny en cada recuerdo tu risa se va,\ncomo luz que se apaga... y no vuelve jamás.\n\nÉramos tan jóvenes, tan llenos de sol,\ny bastó una respuesta para romperlo en dos.\nQuedó en el aire un «si tan solo...» perdido,\ny un «perdóname» eterno que nunca fue oído."
      },
      {
        "parte": "Parte III — La tormenta y la ausencia",
        "titulo": "Mi tormenta eterna",
        "texto": "Desde que te fuiste, mi cielo no se despeja;\nmis días se volvieron días de una tormenta sin tregua,\ny en medio de este desconcertante ruido\ndescubro el silencio de saber que eras tú mi única luz.\n\nQué cruel es esta vida que te alejó de mi lado,\ndejando mis tardes cubiertas de una infinita oscuridad,\ny qué hermosa es a la vez...\ncuando apaga el mundo y me presta tus ojos al llegar la noche.\n\n¿Por qué? Porque es solo ahí... en mis sueños\ndonde puedo volver a verte,\nahí donde el tiempo perdona y el abrazo sí alcanza;\ny así paso las horas entre el sol que me falta\ny la tregua bendita de cerrarlo de nuevo.\n\nSi alguna vez el alba decide ser un poquito más justa,\nojalá... te traiga de vuelta en un suspiro.\nMientras tanto, me quedo en el borde del sueño,\ncuidando el único lugar donde todavía te quedas."
      },
      {
        "parte": "Parte III — La tormenta y la ausencia",
        "titulo": "La espera y el silencio",
        "texto": "Desde que te fuiste,\nel reloj aprendió a caminar más lento,\ncomo si cada segundo pesara\nel oro de un recuerdo que ya no encuentra.\n\nLas tazas de café se enfriaron en la espera\ny el aire de la tarde se volvió una pregunta;\nbusco tu rostro en la luz que desespera,\nen la penumbra que a mis sombras se junta.\n\nNo es que el mundo se haya detenido,\nes que el color se fue marchando contigo;\nmi corazón es un cuarto desatendido\ndonde el silencio es mi único testigo.\n\nTe extraño con la calma de lo que ya no vuelve,\ncon la nostalgia dulce de lo que fue verdad;\nun hilo de seda que el tiempo no disuelve,\nhabitando el centro de mi soledad."
      },
      {
        "parte": "Parte III — La tormenta y la ausencia",
        "titulo": "El frío de tu larga ausencia",
        "texto": "Desde que te fuiste,\nlos días ya no tienen prisa,\nse quedan suspendidos...\ncomo si también te buscaran.\n\nHay un frío instalado en mi pecho;\nno es el clima,\nno es la noche,\neres tú...\nhaciendo falta donde más dolías.\n\nPorque antes de ti,\ntodo era oscuro.\nSilencios largos,\ncaminos sin sentido,\nun mundo donde nada brillaba.\n\nY llegaste tú,\ncomo la única luz\ncapaz de encender mi vida,\nla chispa que le dio nombre\na todo lo que sentía."
      },
      {
        "parte": "Parte III — La tormenta y la ausencia",
        "titulo": "Claridad en el caos",
        "texto": "Eras mi claridad en medio del caos,\nmi refugio en los días grises,\nmi razón para creer\nque incluso la oscuridad\npodía tener belleza.\n\nPero te fuiste...\ny con tu partida\nse apagó todo.\n\nAhora camino entre sombras\nque llevan tu nombre,\nrecordando cómo iluminabas\ncada rincón de mí.\n\nTe pienso todos los días,\nen cada instante vacío,\nen cada canción que duele más\nporque ya no estás.\n\nY es extraño...\nser joven y sentir este peso,\ncomo si el tiempo no avanzara\ndesde el momento en que te perdí."
      },
      {
        "parte": "Parte IV — La confesión y el «hubiera»",
        "titulo": "Ceniza y reproche",
        "texto": "Aún guardo el eco de tu nombre en el viento;\naunque mis manos ya no sepan a ti,\ndesde que te fuiste vivo en este intento\nde ser ceniza de un fuego que fue miel.\n\nDesde que te fuiste mi corazón no ha vuelto a latir,\nmi alma no ha vuelto a sonreír\ny mi mente cada día espera tu llegada.\n\nDesde que te fuiste cada día te extraño más, cada día me reprocho a mí mismo ese tonto error, cada día me castigo con el recuerdo de lo que pudo haber sido. Desde que te fuiste mi vida ya no tiene color, mi mundo ya no tiene sentido; me aferro a mis recuerdos desesperado para que no te vayas de ahí. Desde que te fuiste, amada mía, es como si el destino me hubiera castigado, porque si tú no estás mi vida no tiene sentido."
      },
      {
        "parte": "Parte IV — La confesión y el «hubiera»",
        "titulo": "Las frases que nunca te dije",
        "texto": "Las frases que nunca te dije\nse me quedaron guardadas en el pecho,\ncomo cartas sin destino ni final,\nlas palabras que en silencio te hice\ny que nunca pude pronunciar.\n\nTe quise en cada instante sin medida,\nen los días de sol y en tempestad,\npero fui cobarde con el alma herida,\ny hoy me pesa toda esa verdad.\n\nEras luz en mi mundo tan oscuro,\nmi refugio, mi paz, mi claridad,\ny ahora camino solo e inseguro,\nrecordando lo que no supe dar.\n\nQuise decirte: «quédate conmigo»,\nque en tus ojos encontré mi hogar,\nque sin ti el tiempo es un castigo\ny mi risa aprendió a callar.\n\nQuise decirte que eras mi vida,\nque en tu voz descansaba mi ser,\npero el miedo ganó la partida,\ny hoy me duele no habértelo hecho ver."
      },
      {
        "parte": "Parte IV — La confesión y el «hubiera»",
        "titulo": "El nudo y la segunda oportunidad",
        "texto": "Te pienso cada noche callada,\ncuando el mundo parece dormir,\ny en mi mente tu risa guardada\nvuelve lenta a sobrevivir.\n\nEres ese recuerdo que no olvido,\nesa herida que no quiere cerrar,\nel «hubiera» que llevo conmigo,\nla historia que no supe cuidar.\n\nSi el tiempo me diera otra oportunidad,\nno habría silencio ni temor,\nte diría sin miedo la verdad:\nque siempre fuiste el amor de mi amor.\n\nY aunque ya no estés aquí a mi lado,\nni tus manos me puedan tocar,\nen mi pecho tu nombre ha quedado...\ncomo un eco que no va a callar.\n\nDesde que te fuiste mi garganta es un nudo, tal vez atorada por todas esas frases que no te dije por cobarde y que el tiempo me ha hecho pagar, porque me ha impuesto el castigo del «hubiera» mientras me trae de vuelta tu recuerdo. Y si tal vez el destino me diera oportunidad, no fallaría, y con voz firme y la mano en el pecho te diría todas aquellas frases que nunca te dije."
      },
      {
        "parte": "Parte IV — La confesión y el «hubiera»",
        "titulo": "La tarde de septiembre",
        "texto": "Ahora el alma pesa como noche sin luna,\ncomo culpa que arde y no encuentra ninguna\nforma de volver a ese instante fugaz,\ndonde todo era nuestro... y yo lo dejé atrás.\n\nSi el tiempo escuchara este ruego tardío,\nvolvería a ese instante, cambiaría el vacío;\npero solo me queda aprender a sentir\nque a veces un error... es perder y vivir.\n\nY te amo en silencio, donde duele más,\nen lo que no fue... y ya nunca será.\n\nRecuerdo ese día, tarde de septiembre: tú estabas tan bella, tan llena de energía, y yo tan perdido y vacío, pero al mismo tiempo tan enamorado. Por eso maldigo el momento en que mi boca fue mi propia sentencia, el momento en que yo mismo me condené. Ahora, desde que te fuiste, vivo con el peso de mi error sobre mi alma, alma que te anhela y te extraña, que vive sumida en el dolor de lo que nunca fue y lo que nunca será."
      },
      {
        "parte": "Parte V — La vigilia",
        "titulo": "Vivir a medias y el eclipse",
        "texto": "Extrañarte se volvió costumbre,\ny buscarte...\nmi forma de no perderme del todo.\n\nSi supieras cuánto daría\npor volver a verte brillar en mi vida,\npor sentir otra vez\ncómo rompías mi oscuridad.\n\nPero aquí estoy...\naprendiendo a vivir a medias,\ncon este frío que dejaste,\ncon este mundo apagado\ndesde que tu luz se fue.\n\nDesde que te fuiste no dejo de sentir el frío de tu larga ausencia; tú eres mi única luz en la propia oscuridad de mi alma. Extrañándote cada día más y preguntándome si algún día volverás y si podrás perdonarme, cada día te pienso y me aferro a tu recuerdo porque es la única manera que me queda de que te quedes conmigo. Te extraño como las flores a la lluvia, como el sol a la luna esperando un eclipse para volver a encontrarte."
      }
    ]
  },
  {
    id: "cartografia-del-silencio", tipo: "poema", titulo: "Cartografía del silencio",
    autor: "lucia-ferrer", fecha: "2026-12-12", etiquetas: ["ausencia", "memoria"],
    descripcion: "Un mapa para orientarse cuando alguien ya no está.",
    lecturas: 4120, reacciones: { conmovio: 128, inspiro: 94, encanta: 211 }, color: "color-vino",
    texto: "Dibujé en tu ausencia un mapa sin norte,\ncada calle llevaba el nombre de una pausa.\nY aprendí que el silencio también tiene puertos\ndonde atracan las palabras que no dijimos.\n\nNo hay brújula para lo que se fue,\npero hay faros:\nuna taza que nadie lava,\nuna canción a medio tararear,\nla luz de las seis entrando sin permiso.\n\nAsí me oriento ahora.\nNo hacia ti,\nsino hacia lo que aprendí a nombrar\ncuando ya no estabas."
  },
  {
    id: "inventario-de-mar", tipo: "poema", titulo: "Inventario de mar",
    autor: "lucia-ferrer", fecha: "2026-12-03", etiquetas: ["mar", "infancia"],
    descripcion: "Lo que el mar devuelve cuando uno vuelve a la playa de la infancia.",
    lecturas: 1630, reacciones: { conmovio: 40, inspiro: 52, encanta: 77 }, color: "color-azul",
    texto: "Tres conchas sin dueño,\nun nombre escrito en la arena\nque la ola corrigió dos veces,\nel olor a sal en el suéter de mi padre.\n\nEl mar no guarda nada:\nlo presta.\nY uno vuelve, cada tanto,\na pagar los intereses."
  },
  {
    id: "relojes-que-se-atrasan", tipo: "escrito", titulo: "Relojes que se atrasan",
    autor: "tomas-aranda", fecha: "2026-12-15", etiquetas: ["microrrelato", "tiempo"],
    descripcion: "En un pueblo donde las horas llegan tarde a propósito.",
    lecturas: 3810, reacciones: { conmovio: 66, inspiro: 101, encanta: 150 }, color: "color-sepia",
    texto: "En el pueblo de Ana, los relojes se atrasaban a propósito. No era un defecto: el relojero, viejo y terco, los ajustaba así para que nadie llegara a tiempo a las despedidas.\n\nDurante años funcionó. Los trenes partían sin pasajeros que lloraran en el andén, y las cartas de adiós llegaban cuando ya nadie recordaba por qué se habían escrito.\n\nEl día que murió el relojero, todos los relojes se pusieron en hora a la vez. Ana llegó puntual por primera vez en su vida. Y entendió, de golpe, todo lo que el viejo les había regalado."
  },
  {
    id: "la-llave", tipo: "escrito", titulo: "La llave",
    autor: "tomas-aranda", fecha: "2026-11-28", etiquetas: ["microrrelato", "misterio"],
    descripcion: "Una llave que no abre ninguna puerta conocida.",
    lecturas: 2240, reacciones: { conmovio: 21, inspiro: 48, encanta: 90 }, color: "color-musgo",
    texto: "Encontré una llave en el bolsillo de un abrigo que nunca compré. La probé en todas las puertas de la casa, en el buzón, en el viejo baúl de la abuela.\n\nNo abrió nada.\n\nEsa noche, al apagar la luz, oí desde dentro del armario un clic suave, como de cerradura que cede. No me atreví a mirar. Pero desde entonces, cada mañana, el abrigo amanece un poco más gastado."
  },
  {
    id: "elogio-de-la-letra-pequena", tipo: "escrito", titulo: "Elogio de la letra pequeña",
    autor: "ines-valdivia", fecha: "2026-12-10", etiquetas: ["ensayo", "lectura"],
    descripcion: "Un breve ensayo sobre leer con atención.",
    lecturas: 1180, reacciones: { conmovio: 12, inspiro: 63, encanta: 44 }, color: "color-azul",
    texto: "Lo importante casi siempre viene escrito en voz baja. En los contratos, en las cartas de amor, en los márgenes de los libros prestados. La letra pequeña es la forma que tiene el mundo de comprobar si estamos prestando atención.\n\nLeer bien no es leer rápido. Es detenerse en la coma que alguien puso con cuidado, en la palabra que no esperábamos, en el silencio que hay entre dos párrafos.\n\nQuizás por eso los buenos lectores se reconocen: caminan por la vida como quien lee una nota al pie."
  },
  {
    id: "sobre-la-espera", tipo: "frase", titulo: "Sobre la espera",
    autor: "mateo-rios", fecha: "2026-12-18", etiquetas: ["espera"],
    descripcion: "", lecturas: 960, reacciones: { conmovio: 30, inspiro: 71, encanta: 58 }, color: "color-musgo",
    texto: "Esperar también es una forma de escribir con los ojos."
  },
  {
    id: "frases-que-se-recuerdan", tipo: "frase", titulo: "Frases que se recuerdan",
    autor: "mateo-rios", fecha: "2026-12-14", etiquetas: ["lectura"],
    descripcion: "", lecturas: 1420, reacciones: { conmovio: 19, inspiro: 88, encanta: 102 }, color: "color-vino",
    texto: "Hay frases que no se leen: se recuerdan antes de terminar."
  },
  {
    id: "distancia-del-verso", tipo: "frase", titulo: "La distancia del verso",
    autor: "lucia-ferrer", fecha: "2026-12-08", etiquetas: ["poesía"],
    descripcion: "", lecturas: 2010, reacciones: { conmovio: 44, inspiro: 120, encanta: 96 }, color: "color-sepia",
    texto: "El verso es la distancia más corta entre dos silencios."
  },
  {
    id: "la-casa-de-los-cuadernos", tipo: "libro", titulo: "La casa de los cuadernos",
    autor: "ines-valdivia", fecha: "2026-12-16", etiquetas: ["novela", "familia", "memoria"],
    descripcion: "Una nieta hereda la casa de su abuela y, con ella, un cuaderno por cada año que la abuela no quiso olvidar.",
    lecturas: 5230, reacciones: { conmovio: 210, inspiro: 87, encanta: 260 }, color: "color-sepia",
    capitulos: [
      { titulo: "1. La herencia", texto: "Mi abuela guardaba un cuaderno por cada año que no quiso olvidar. Lo supe el día que el notario me entregó las llaves de su casa y una nota escrita con su letra inclinada: «Empieza por el de 1961».\n\nLa casa olía a naranjas y a papel húmedo. En el estudio, detrás de una cortina verde, había tres estantes llenos de cuadernos de tapas duras, cada uno con un año escrito en el lomo. No estaban todos. Faltaban años enteros, como dientes en una sonrisa vieja.\n\nBusqué el de 1961. Era azul, con las esquinas gastadas. En la primera página había una sola frase: «Hoy conocí a alguien que no es tu abuelo»." },
      { titulo: "2. Los años que faltan", texto: "Pasé la primera noche contando. Había cuarenta y dos cuadernos, pero mi abuela vivió ochenta y siete años. Hice una lista de los años ausentes y la pegué en la pared con cinta adhesiva, como hacen los detectives en las películas.\n\nAlgunos huecos eran fáciles de entender: 1973, el año en que murió su hermano; 1988, cuando cerró la panadería. Otros no tenían explicación. ¿Qué había pasado en 1959? ¿Y en 2004, el año en que yo nací?\n\nAl amanecer, sin haber dormido, abrí de nuevo el cuaderno azul. Quería saber quién era ese alguien." },
      { titulo: "3. El hombre del puerto", texto: "Se llamaba Andrés y vendía mapas antiguos en un puesto del puerto. Mi abuela lo describía con una precisión que me avergonzó un poco: las manos manchadas de tinta, la costumbre de silbar al revés, la forma en que doblaba los mapas «como si les tuviera miedo».\n\nDurante tres meses, según el cuaderno, ella fue cada jueves al puerto con una excusa distinta. Nunca compró un mapa. Él nunca preguntó por qué volvía.\n\nLa última entrada de 1961 decía: «Hoy me regaló uno sin cobrármelo. Es un mapa de un lugar que no existe». Y debajo, pegado con cuidado, había un pedazo de papel amarillento con una costa dibujada a mano." }
    ]
  }
];

/* ---------- FRASES DEL DÍA (rotan cada día) ---------- */
const FRASES_DIA = [
  { texto: "Hay personas que llegan y se van, y hay otras que se vuelven eternas sin quererlo.", autor: "Heberto Chang" },
  { texto: "Te extraño como las flores a la lluvia, como el sol a la luna esperando un eclipse para volver a encontrarte.", autor: "Heberto Chang" },
  { texto: "Escribir es dejar una puerta entreabierta para que otro entre a habitarte.", autor: "Inés Valdivia" },
  { texto: "Hay frases que no se leen: se recuerdan antes de terminar.", autor: "Mateo Ríos" },
  { texto: "El verso es la distancia más corta entre dos silencios.", autor: "Lucía Ferrer" },
  { texto: "Todo relato empieza con un objeto fuera de lugar.", autor: "Tomás Aranda" },
  { texto: "Esperar también es una forma de escribir con los ojos.", autor: "Mateo Ríos" }
];

/* ---------- RINCÓN DIDÁCTICO ---------- */
const APRENDE = {
  generos: [
    { nombre: "Poesía", texto: "Expresa emociones e ideas con un lenguaje cuidado, ritmo e imágenes. Puede tener rima y métrica o ser verso libre.", consejo: "Lee tu poema en voz alta: el oído descubre lo que el ojo no ve." },
    { nombre: "Cuento", texto: "Narración breve con pocos personajes y un solo conflicto central. Busca un efecto único en el lector.", consejo: "Empieza lo más cerca posible del conflicto." },
    { nombre: "Novela", texto: "Narración extensa que desarrolla personajes, tramas secundarias y la evolución de un mundo a lo largo del tiempo.", consejo: "Antes de escribir, conoce qué quiere tu protagonista y qué se lo impide." },
    { nombre: "Ensayo", texto: "Texto en prosa donde el autor reflexiona sobre un tema con una mirada personal y argumentos propios.", consejo: "Una buena pregunta vale más que una respuesta rápida." },
    { nombre: "Microrrelato", texto: "Historia brevísima (a veces menos de 100 palabras) que sugiere más de lo que cuenta. El final suele sorprender.", consejo: "Cada palabra debe ganarse su lugar: si sobra, quítala." }
  ],
  recursos: [
    { nombre: "Metáfora", texto: "Identifica una cosa con otra por su parecido, sin usar «como».", ejemplo: "«Tus ojos son dos luceros.»" },
    { nombre: "Símil o comparación", texto: "Compara dos elementos usando «como», «cual» o «parece».", ejemplo: "«Blanca como la nieve.»" },
    { nombre: "Anáfora", texto: "Repite una o más palabras al inicio de varios versos o frases.", ejemplo: "«Te busqué en la lluvia, te busqué en la sombra, te busqué en mí.»" },
    { nombre: "Hipérbole", texto: "Exagera de forma intencional para dar fuerza a una idea.", ejemplo: "«Te he dicho un millón de veces que no corras.»" },
    { nombre: "Personificación", texto: "Atribuye cualidades humanas a objetos, animales o ideas.", ejemplo: "«El viento susurraba secretos a los árboles.»" },
    { nombre: "Aliteración", texto: "Repite sonidos parecidos para crear musicalidad.", ejemplo: "«El ruido con que rueda la ronca tempestad.»" },
    { nombre: "Antítesis", texto: "Contrapone dos ideas o palabras opuestas.", ejemplo: "«Es tan corto el amor y es tan largo el olvido.»" },
    { nombre: "Oxímoron", texto: "Une dos palabras de significado contrario en una misma expresión.", ejemplo: "«Un silencio atronador.»" }
  ],
  consejos: [
    "Escribe todos los días, aunque sean cinco líneas. El hábito vale más que la inspiración.",
    "Lee el doble de lo que escribes, y lee a autores distintos de ti.",
    "Deja reposar tu texto al menos un día antes de corregirlo.",
    "Muestra, no cuentes: en lugar de «estaba triste», describe lo que hace alguien triste.",
    "Corta los adverbios terminados en «-mente» cuando no aporten nada.",
    "Lee en voz alta para descubrir frases torpes y repeticiones.",
    "Comparte tu obra y acepta los comentarios: cada lector es un espejo distinto."
  ],
  glosario: [
    { termino: "Aliteración", def: "Repetición de sonidos semejantes en palabras cercanas." },
    { termino: "Estrofa", def: "Grupo de versos que forman una unidad dentro del poema." },
    { termino: "Hipérbaton", def: "Alteración del orden habitual de las palabras en la oración." },
    { termino: "Métrica", def: "Medida de los versos según su número de sílabas." },
    { termino: "Narrador", def: "Voz que cuenta la historia; puede ser protagonista, testigo u omnisciente." },
    { termino: "Prosa poética", def: "Texto en prosa que usa recursos propios de la poesía." },
    { termino: "Rima asonante", def: "Coinciden solo las vocales a partir de la última vocal acentuada." },
    { termino: "Rima consonante", def: "Coinciden vocales y consonantes a partir de la última vocal acentuada." },
    { termino: "Soneto", def: "Poema de catorce versos endecasílabos: dos cuartetos y dos tercetos." },
    { termino: "Verso libre", def: "Verso que no sigue una métrica ni rima fijas." },
    { termino: "Zeugma", def: "Figura en la que una palabra se sobreentiende en varias frases sin repetirla." }
  ]
};

const RETO = {
  semana: 51, diasRestantes: 4, participaciones: 57,
  enunciado: "Escribe un poema de ocho versos sobre una ventana que nadie abre.",
  reglas: ["Máximo 8 versos.", "Usa al menos un recurso literario (metáfora, anáfora…).", "Envíala desde «Envía tu obra» eligiendo «Participación en el reto»."]
};

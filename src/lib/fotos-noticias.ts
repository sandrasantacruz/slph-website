/**
 * Fotos «detrás de los micrófonos» al final de algunas noticias (Sandra, 1 dic 2026).
 * Van en la web, no en pulpo. La clave es la dirección de la noticia (post.id).
 * Solo con permiso de las personas que salen (en menores, de su familia).
 */
export type FotoNoticia = { src: string; alt: string; pie: string; ancho: number; alto: number };
/** Tira tipo carrete de fotos, más pequeña, debajo de la galería (Sandra, 6 dic 2026: los bocetos del concurso). */
export type TiraNoticia = { titulo: string; fotos: { src: string; alt: string }[]; enlace?: { href: string; texto: string } };
/** `texto`: con una sola foto, se pinta la polaroid con este texto manuscrito al lado (Sandra, 6 dic 2026).
 *  `grande`: la polaroid a casi todo el ancho y el texto debajo, para fotos que hay que poder leer (Sandra, 13 dic 2026: el mural). */
/** `tras`: texto del cuerpo de la noticia tras cuyo párrafo (o cita) va el bloque, en lugar de ir al final
 *  (Sandra, 13 dic 2026: el mural justo debajo de la frase que lo nombra). Si no se encuentra, va al final. */
export type GaleriaNoticia = { titulo: string; fotos: FotoNoticia[]; tira?: TiraNoticia; credito?: string; texto?: string; grande?: boolean; tras?: string };

/** Una noticia puede llevar varios bloques seguidos, cada uno con su título (Sandra, 13 dic 2026: Ciudad Alta 2023). */
export const FOTOS_NOTICIAS: Record<string, GaleriaNoticia | GaleriaNoticia[]> = {
  // Estreno del musical, Teatro CICCA, 14 jul 2016 (publicada 19 dic 2026). Cartel vertical sin recorte; Lili = animación de 4 fotos.
  'estreno-teatro-cicca-2016': [
    {
      titulo: 'así lo anunciamos',
      tras: 'Esa noche nació todo lo que hoy es SLPH',
      texto: 'En nuestro cartel, unos peces perplejos miraban una rueda atravesada por un tridente que flotaba entre la contaminación: así empezaba a contarse lo que pasaba en el fondo del mar, en un musical que nadie había visto antes.',
      fotos: [{ src: '/assets/noticias/estreno-2016/si-los-peces-hablaran-estreno-2016-cartel.webp', ancho: 842, alto: 1191, pie: '¿qué hace una rueda en el mar?', alt: 'Cartel del musical “Si los peces hablaran…”, estrenado el 14 de julio de 2016 en el Teatro CICCA: peces de colores miran sorprendidos una rueda atravesada por un tridente que flota entre la contaminación' }],
    },
    {
      titulo: 'seis personajes, una sola voz',
      tras: 'nadaron por primera vez sobre un escenario',
      texto: 'Lili Quintana, sin salir a escena, dio vida con su voz a seis personajes. Al final subió al escenario, cómo no, para celebrarlo con nosotros.',
      fotos: [{ src: '/assets/noticias/estreno-2016/si-los-peces-hablaran-estreno-2016-lili-quintana-saludo.webp', ancho: 1200, alto: 800, pie: 'Lili Quintana, con parte del elenco', alt: 'Saludo final en el escenario del CICCA: parte del elenco con su vestuario y Lili Quintana con un vestido de flores, junto a Bella Azul' }],
    },
    {
      titulo: 'la noche del estreno',
      tras: 'el público los había escuchado',
      fotos: [
        { src: '/assets/noticias/estreno-2016/si-los-peces-hablaran-estreno-2016-pequenitas.webp', ancho: 1500, alto: 1000, pie: 'las más pequeñitas, en escena', alt: 'Niñas pequeñas con tutú rosa y diadema bailan en el Arrecife de Colores' },
        { src: '/assets/noticias/estreno-2016/si-los-peces-hablaran-estreno-2016-dona-paciencia.webp', ancho: 1500, alto: 1000, pie: 'doña Paciencia, por primera vez', alt: 'Doña Paciencia, la gran tortuga, junto a una de las más pequeñas' },
        { src: '/assets/noticias/estreno-2016/si-los-peces-hablaran-estreno-2016-banistas.webp', ancho: 1500, alto: 1000, pie: 'los bañistas, con aletas', alt: 'Los bañistas de la Danza de las Aletas, con bañadores de rayas, levantan a una compañera' },
        { src: '/assets/noticias/estreno-2016/si-los-peces-hablaran-estreno-2016-lema.webp', ancho: 1500, alto: 1000, pie: 'y el lema, bien alto', alt: 'Bailarinas sostienen la pancarta “¡No a la basura, el mar no se contamina!”' },
      ],
    },
  ],
  // Las elegidas en CELESTE (SLPH_3ª Edición+Cuadernillo, «Si los peces hablaran_…»): IMG_1793, 1801 y 1765; el bodegón 1811 (sin la caja de la luz de la 1808) es de la tarjeta (JESÚS ARENCIBIA_ 14-06-26), para no repetir a la niña (Sandra).
  // Hay permiso de la familia (Sandra, 12 dic 2026). Arriba el cuento, abajo el cuadernillo. La portada es la niña del Centro.
  // Corralejo (La Oliva), 22 jun 2025. Elegidas con Sandra el 18 dic 2026: DSC_0032 (CELESTE › Corralejo; mejorada con Higgsfield,
  // aprobada por Sandra), MG_6565 (Drive › CORRALEJO, recortada sin techo ni bailarina de la izquierda), DSC_0011 (CELESTE) y una
  // captura de DSC_0002 a los 18 s (Drive). Hay permiso de la familia de Amelia. La portada (Mayla con doña Paciencia) no se repite.
  // Colegio Claret de Tamaraceite, 18 mar 2024 (Descargas › COLEGIO CLARET, fotos de WhatsApp). Elegidas con Sandra el 18 dic 2026;
  // las dos de Betta llevan la fecha en que se enviaron (dic 2023), no la de la función. Van tras la cita del informe de valoración.
  // 32.ª Feria del Libro de Las Palmas, 7 nov 2020 (easystore › Feria del Libro LP_7-11-20 y WhatsApp de Sandra, 19 dic 2026).
  // La de lengua de signos va sola y explicada (Sandra); galería de 4. En la carpa, Sandra con sus padres.
  'feria-del-libro-de-las-palmas': [{
    titulo: 'para que nadie se quede fuera',
    tras: 'difundir juntos el mensaje',
    texto: 'Dos intérpretes tradujeron la presentación a lengua de signos a la vez que Sandra leía y hablaba, para que el cuento llegara también a las personas sordas.',
    fotos: [
      { src: '/assets/noticias/feria-del-libro-2020/si-los-peces-hablaran-feria-del-libro-2020-lengua-de-signos.webp', ancho: 1500, alto: 1000, pie: 'el cuento, también en lengua de signos', alt: 'Sandra Santa Cruz lee el cuento en el escenario del Museo Elder mientras un intérprete de lengua de signos, con mascarilla, traduce de pie' },
    ],
  }, {
    titulo: 'una mañana en el Museo Elder',
    tras: 'te esperamos en la feria',
    fotos: [
      { src: '/assets/noticias/feria-del-libro-2020/si-los-peces-hablaran-feria-del-libro-2020-listos-para-despegar.webp', ancho: 1500, alto: 1000, pie: '¡listos para despegar por el mar!', alt: 'El escenario del Museo Elder con la pantalla de Si los peces hablaran…, redes y plásticos, y los cohetes del museo detrás' },
      { src: '/assets/noticias/feria-del-libro-2020/si-los-peces-hablaran-feria-del-libro-2020-los-banistas-se-sabran-comportar.webp', ancho: 1500, alto: 1000, pie: 'los bañistas, ¿se sabrán comportar?', alt: 'Sandra Santa Cruz, doña Paciencia y dos bañistas con bañador de rayas en el escenario del Museo Elder' },
      { src: '/assets/noticias/feria-del-libro-2020/si-los-peces-hablaran-feria-del-libro-2020-estos-si-ayudan-a-dona-paciencia.webp', ancho: 1500, alto: 1000, pie: 'estos sí, ¡ayudan a doña Paciencia!', alt: 'Dos bañistas con bañador de rayas junto a doña Paciencia, la gran tortuga, en el Museo Elder' },
      { src: '/assets/noticias/feria-del-libro-2020/si-los-peces-hablaran-feria-del-libro-2020-a-la-carpa-a-firmar-en-familia.webp', ancho: 1500, alto: 1000, pie: 'y a la carpa, a firmar en familia', alt: 'Sandra Santa Cruz con sus padres, con mascarilla, en la carpa de firmas de la Feria del Libro, junto a la mesa con el cuento' },
    ],
  }],
  // Casa-Museo Pérez Galdós, 5 jun 2023 (Día Mundial de los Océanos; aplazada del 28 abr por un apagón). Solo hay una foto
  // de la función (la sala llena); las otras tres son fotogramas de nuestro vídeo. Elegidas con Sandra el 19 dic 2026.
  'dia-mundial-de-los-oceanos-2023-galdos': {
    titulo: 'una mañana con don Benito',
    tras: 'palabra de directora',
    fotos: [
      { src: '/assets/noticias/galdos-2023/si-los-peces-hablaran-galdos-2023-colorines-encuentra-a-don-benito.webp', ancho: 1500, alto: 1000, pie: 'Colorines encuentra a don Benito', alt: 'Colorines, con su peluca morada, junto a Benito Pérez Galdós con bastón, en la Casa-Museo Pérez Galdós' },
      { src: '/assets/noticias/galdos-2023/si-los-peces-hablaran-galdos-2023-dona-paciencia-tortugueando.webp', ancho: 1500, alto: 1000, pie: 'doña Paciencia, tortugueando', alt: 'Doña Paciencia, la gran tortuga, entre dos marineras del Regimiento de Rescate' },
      { src: '/assets/noticias/galdos-2023/si-los-peces-hablaran-galdos-2023-los-escolares-se-sumergieron-en-el-mar.webp', ancho: 1500, alto: 1000, pie: 'los escolares se sumergieron en el mar', alt: 'El alumnado del Colegio San José Dominicas, sentado en el suelo, mira la función ante la pantalla con el fondo del mar' },
      { src: '/assets/noticias/galdos-2023/si-los-peces-hablaran-galdos-2023-los-peces-espada-al-rescate-del-mar.webp', ancho: 1500, alto: 1000, pie: 'los peces espada, al rescate del mar', alt: 'Dos bailarinas con trajes de rayas y faldas rojas bailan ante una pantalla con el fondo del mar' },
    ],
  },
  // Biblioteca Municipal de Teror, Fiestas del Agua, 15 jul 2019 (easystore › EVENTOS SLPH › SLPH_Biblioteca de TEROR_15.06.19,
  // carpeta mal fechada): peces_1, peces_22, peces_29 y peces_37. Portada peces_30. Elegidas el 19 dic 2026.
  'biblioteca-municipal-de-teror': {
    titulo: 'una tarde en Teror',
    tras: 'la puerta de las aulas',
    fotos: [
      { src: '/assets/noticias/biblioteca-teror-2019/si-los-peces-hablaran-biblioteca-teror-2019-recien-salido-de-la-imprenta-peces-1.webp', ancho: 1500, alto: 1000, pie: 'recién salido de la imprenta', alt: 'Ejemplares del cuento Si los peces hablaran… sobre una mesa con una red de pesca, en la Biblioteca Municipal de Teror' },
      { src: '/assets/noticias/biblioteca-teror-2019/si-los-peces-hablaran-biblioteca-teror-2019-y-esto-que-hace-en-el-mar-peces-22.webp', ancho: 1500, alto: 1000, pie: '¿y esto qué hace en el mar?', alt: 'Sandra Santa Cruz levanta una bolsa de plástico ante el público, bajo la pancarta «¡No a la basura, el mar no se contamina!»' },
      { src: '/assets/noticias/biblioteca-teror-2019/si-los-peces-hablaran-biblioteca-teror-2019-dona-paciencia-de-cerca-peces-29.webp', ancho: 1500, alto: 1000, pie: 'doña Paciencia, de cerca', alt: 'Doña Paciencia, la gran tortuga, entre las estanterías de la biblioteca' },
      { src: '/assets/noticias/biblioteca-teror-2019/si-los-peces-hablaran-biblioteca-teror-2019-y-teror-se-puso-a-bailar-peces-37.webp', ancho: 1500, alto: 1000, pie: '¡y Teror se puso a bailar!', alt: 'Niños y familias bailan con los brazos en alto entre las sillas de la biblioteca' },
    ],
  },
  // Biblioteca Pública del Estado, 17 may 2019 (easystore › EVENTOS SLPH › SLPH_Biblioteca Pública del Estado_28.05.19 Marquitos):
  // DSC_0104, DSC_0154, DSC_0172 y la foto de grupo con May Gómez y Alicia Herrera. Elegidas con Sandra el 18 dic 2026.
  'biblioteca-publica-del-estado-en-las-palmas': {
    titulo: 'una tarde en la Biblioteca',
    tras: 'era el mejor respaldo',
    fotos: [
      { src: '/assets/noticias/biblioteca-publica-del-estado-2019/si-los-peces-hablaran-biblioteca-publica-del-estado-2019-bella-azul-da-la-voz-de-alarma-dsc-0104.webp', ancho: 1500, alto: 1000, pie: 'Bella Azul da la voz de alarma', alt: 'Bella Azul señala al público junto a la pancarta «¡No a la basura, el mar no se contamina!», con una red y un neumático en la Sala de Actos de la Biblioteca' },
      { src: '/assets/noticias/biblioteca-publica-del-estado-2019/si-los-peces-hablaran-biblioteca-publica-del-estado-2019-fuera-el-plastico-dsc-0154.webp', ancho: 1500, alto: 1000, pie: '¡fuera el plástico!', alt: 'Las niñas del Centro de Danza Sandra Santa Cruz saltan con botellas de plástico en alto ante la pantalla con el logo de Si los peces hablaran…' },
      { src: '/assets/noticias/biblioteca-publica-del-estado-2019/si-los-peces-hablaran-biblioteca-publica-del-estado-2019-todos-a-bailar-con-dona-paciencia-dsc-0172.webp', ancho: 1500, alto: 1000, pie: '¡y todos a bailar con doña Paciencia!', alt: 'Doña Paciencia y los marineros bailan agitando peces de colores mientras el público levanta los brazos desde las sillas' },
      { src: '/assets/noticias/biblioteca-publica-del-estado-2019/si-los-peces-hablaran-biblioteca-publica-del-estado-2019-junto-a-may-gomez-y-alicia-herrera.webp', ancho: 1500, alto: 1000, pie: 'junto a May Gómez y Alicia Herrera', alt: 'Foto de grupo al final de la performance con el elenco, el alumnado del Centro y las investigadoras marinas May Gómez y Alicia Herrera' },
    ],
  },
  'colegio-claret-tamaraceite': {
    titulo: 'una mañana en el Claret',
    tras: 'no te quedes de aletas cruzadas',
    fotos: [
      { src: '/assets/noticias/claret-2024/si-los-peces-hablaran-claret-2024-primero-el-maquillaje-photo-20231201-132330.webp', ancho: 1500, alto: 1000, pie: 'primero, el maquillaje', alt: 'Betta se mira en un espejo redondo junto a una cara pintada de purpurina verde y dorada, mientras la maquillan antes de salir a escena' },
      { src: '/assets/noticias/claret-2024/si-los-peces-hablaran-claret-2024-lista-para-salir-photo-20231201-132513.webp', ancho: 1500, alto: 1000, pie: 'lista para salir', alt: 'Betta, con tutú blanco y maillot azul de lentejuelas, cruza los brazos sobre el pecho junto a un montón de envases y bolsas de plástico' },
      { src: '/assets/noticias/claret-2024/si-los-peces-hablaran-claret-2024-las-mascarillas-tambien-llegan-al-mar-escena-photo-20240318-142709.webp', ancho: 1500, alto: 1000, pie: 'las mascarillas también llegan al mar', alt: 'En el escenario del Claret, Bella Azul, Betta, doña Paciencia y los marineros tiran de una cuerda de plástico mientras el pirata llena una bolsa de basura, ante una pantalla con mascarillas flotando en el fondo del mar' },
      { src: '/assets/noticias/claret-2024/si-los-peces-hablaran-claret-2024-el-oceano-convertido-en-basurero-escena-photo-20240318-142708-6.webp', ancho: 1500, alto: 1000, pie: 'el océano convertido en basurero', alt: 'Bailarines con disfraces hechos de envases y bolsas de plástico, los monstruos de basura, sobre el escenario del Claret ante el público' },
    ],
  },
  'rumbo-a-fuerteventura': {
    titulo: 'rumbo a la isla majorera',
    tras: 'Eso es justo lo que buscamos',
    fotos: [
      { src: '/assets/noticias/corralejo-2025/si-los-peces-hablaran-corralejo-2025-amelia-con-gotita-saltarina-dsc-0032.webp', ancho: 1500, alto: 1000, pie: 'del Centro de Danza a Corralejo', alt: 'Amelia, alumna del Centro de Danza Sandra Santa Cruz, sonríe junto a Gotita Saltarina y su marioneta azul ante el cartel del cuento Si los peces hablaran…' },
      { src: '/assets/noticias/corralejo-2025/si-los-peces-hablaran-corralejo-2025-la-familia-del-mar-crece-mg-6565.webp', ancho: 1500, alto: 1000, pie: 'la familia del mar crece', alt: 'Una madre y sus dos hijas posan con Gotita Saltarina, Colorines y las bailarinas con sus peces de colores ante la pancarta «¡No a la basura, el mar no se contamina!» en el vestíbulo del Auditorio de Corralejo' },
      { src: '/assets/noticias/corralejo-2025/si-los-peces-hablaran-corralejo-2025-un-nuevo-aliado-dsc-0011.webp', ancho: 1500, alto: 1000, pie: 'un nuevo aliado', alt: 'Un niño sonríe entre las bailarinas, Colorines, Gotita Saltarina y una estrella de mar en el vestíbulo del auditorio' },
      { src: '/assets/noticias/corralejo-2025/si-los-peces-hablaran-corralejo-2025-plastico-entre-cuerdas-dsc-0002.webp', ancho: 1500, alto: 1000, pie: 'lo que el mar no quiere', alt: 'Un rollo de cuerdas de pesca enredado con plástico en el escenario, bajo una luz azul que recuerda al fondo del mar' },
    ],
  },
  // Suma Festival, Santa Úrsula, 17-18 jun 2025 (CELESTE › SUMA FESTIVAL Fotos): DSC04594, SLPH_…DSC04592, DSC04607 y DSC04624.
  // Ninguna estaba publicada (la portada y la de /galeria son otras). Elegidas y ordenadas con Sandra el 16 dic 2026;
  // van tras el vídeo del festival (los vídeos, siempre antes que las fotos).
  'suma-festival-de-tenerife': {
    titulo: 'un mar al aire libre',
    tras: 'Así lo contó el propio Suma Festival',
    fotos: [
      { src: '/assets/noticias/suma-festival-2025/si-los-peces-hablaran-suma-festival-2025-cuatro-colegios-llenaron-la-plaza.webp', ancho: 1200, alto: 800, pie: 'cuatro colegios llenaron la plaza', alt: 'La carpa de la Plaza de San Luis llena de escolares, de espaldas, frente al escenario con la gran pantalla de Si los peces hablaran…' },
      { src: '/assets/noticias/suma-festival-2025/si-los-peces-hablaran-suma-festival-2025-hola-santa-ursula.webp', ancho: 1200, alto: 800, pie: '¡hola, Santa Úrsula!', alt: 'Gotita Saltarina con su marioneta azul, doña Paciencia la tortuga y Colorines en el escenario, ante una pantalla con el mar' },
      { src: '/assets/noticias/suma-festival-2025/si-los-peces-hablaran-suma-festival-2025-todo-esto-llega-al-mar.webp', ancho: 1200, alto: 800, pie: 'todo esto llega al mar', alt: 'Bella Azul y Colorines entre bailarinas con trajes hechos de envases y bolsas de plástico, ante la pantalla con el logotipo de Si los peces hablaran…' },
      { src: '/assets/noticias/suma-festival-2025/si-los-peces-hablaran-suma-festival-2025-una-ola-que-no-queremos.webp', ancho: 1200, alto: 800, pie: 'una ola que no queremos', alt: 'Una gran tela blanca de plástico ondea sobre el escenario como una ola, con peces amarillos en alto y doña Paciencia, ante los escolares sentados bajo la carpa' },
    ],
  },

  'tercera-edicion-del-cuento': {
    titulo: 'el cuento y su nuevo compañero',
    tras: 'la presentación queda aplazada para 2027.',
    fotos: [
      { src: '/assets/noticias/tercera-edicion-del-cuento/si-los-peces-hablaran-tercera-edicion-leyendo-a-su-ritmo.webp', ancho: 1200, alto: 800, pie: 'leyendo a su ritmo', alt: 'Un niño lee la 3.ª edición de Si los peces hablaran… sentado en un sillón de una terraza con cactus' },
      { src: '/assets/noticias/tercera-edicion-del-cuento/si-los-peces-hablaran-tercera-edicion-el-cuento-en-familia.webp', ancho: 1200, alto: 800, pie: 'el cuento, en familia', alt: 'Un padre, su hijo y su hija sonríen en una terraza con cactus; el niño, sentado, enseña la portada de la 3.ª edición de Si los peces hablaran…' },
      { src: '/assets/noticias/tercera-edicion-del-cuento/si-los-peces-hablaran-tercera-edicion-a-jugar-con-el-cuadernillo.webp', ancho: 1200, alto: 800, pie: 'a jugar con el cuadernillo', alt: 'Una niña con vestido blanco resuelve con un lápiz el laberinto del cuadernillo de actividades de Si los peces hablaran…' },
      { src: '/assets/noticias/tercera-edicion-del-cuento/si-los-peces-hablaran-tercera-edicion-cuadernillo-y-estrella-de-mar-v2.webp', ancho: 1200, alto: 800, pie: 'tu nuevo compañero', alt: 'El cuadernillo de actividades y personajes para colorear de Si los peces hablaran…, de pie sobre una mesa blanca, con una estrella de mar delante' },
    ],
  },


  // Ciudad Alta, 1 dic 2023 (Descargas › «Si los peces hablaran_Ciudad Alta 2023_regalo colegio.jpg»), recortada a 4:3
  // con Noa y el mural enteros. Los nombres de pila del mural se quedan (Sandra, 13 dic 2026). La portada (Noa en la barca) va en pulpo.
  'distrito-ciudad-alta-del-ayto-de-lpgc': [{
    // Fotos de WhatsApp de una profesora, 1 dic 2023 (Drive, subidas por Sandra el 13 dic 2026). La puerta amarilla del fondo,
    // pasada al color de la sala. Descartada la de los logos del Cabildo y la OFGC (confunde quién organizó; caras de perfil).
    titulo: '¡La Ballena, llena!',
    fotos: [
      { src: '/assets/noticias/ciudad-alta-2023/si-los-peces-hablaran-ciudad-alta-2023-la-ballena-llena.webp', ancho: 1500, alto: 1125, pie: 'un mar de butacas', alt: 'El patio de butacas del Centro Cívico La Ballena lleno de escolares, de espaldas y en penumbra azul, frente al escenario con el mar proyectado y el muro de plásticos delante' },
      { src: '/assets/noticias/ciudad-alta-2023/si-los-peces-hablaran-ciudad-alta-2023-llegan-los-banistas.webp', ancho: 1500, alto: 1125, pie: 'todos compartimos el mar', alt: 'Dos bañistas con trajes de rayas en el escenario, bajo una luz turquesa y con un arrecife proyectado detrás, ante la sala llena de escolares' },
      { src: '/assets/noticias/ciudad-alta-2023/si-los-peces-hablaran-ciudad-alta-2023-peces-que-brillan.webp', ancho: 1500, alto: 1125, pie: 'nadando entre plástico', alt: 'Escena con luz negra: peces fluorescentes verdes en alto sobre una gran tela de plástico que los bailarines mueven como si fuera el mar' },
      { src: '/assets/noticias/ciudad-alta-2023/si-los-peces-hablaran-ciudad-alta-2023-el-mar-no-se-contamina.webp', ancho: 1500, alto: 1125, pie: '¡El mar no se contamina!', alt: 'El elenco, con Bella Azul, doña Paciencia y Noa, en el escenario bajo la pancarta proyectada «¡No a la basura! ¡El mar no se contamina!», ante el público escolar' },
    ],
  }, {
    titulo: 'un regalo hecho entre todos',
    tras: 'nos sorprendió con este mural',
    grande: true,
    texto: 'La mirada de su alumnado.',
    fotos: [
      { src: '/assets/noticias/ciudad-alta-2023/si-los-peces-hablaran-ciudad-alta-2023-mural-ceip-las-rehoyas.webp', ancho: 1200, alto: 900, pie: 'dando voz a los peces', alt: 'Noa, alumna del Centro de Danza Sandra Santa Cruz, sostiene el mural del CEIP Las Rehoyas, con los mensajes «No me saquen del mar», «Sáquenme de la pecera», «No me cocinen» y «Cuiden el mar», en un pasillo decorado con redes y botellas de plástico' },
    ],
  }],

  // Estreno de «¡Del musical al cuento!», Escaleritas, 14 dic 2019 (CELESTE › VIDEOS PENDIENTES › DE MUSICAL A CUENTO).
  // 1 y 2 del fotógrafo (slph.jpg, slph11111.jpg); 3 y 4 de móvil, ANIMARTE (WA0100 y WA0090), recortadas y con el rojo corregido.
  // Elegidas por Sandra (13 dic 2026). La portada (Neptuno con bailarines) se queda en pulpo.
  'si-los-peces-hablaran-de-musical-a-cuento': {
    titulo: 'lo que el mar nos cuenta',
    fotos: [
      { src: '/assets/noticias/escaleritas-2019/si-los-peces-hablaran-escaleritas-2019-abuelo-y-lorena.webp', ancho: 1200, alto: 800, pie: 'Lorena le lee el cuento a su abuelo', alt: 'El Abuelo, con bastón y gafas, sonríe en el escenario mientras Lorena, con sudadera verde y el cuento Si los peces hablaran… en la mano, le lee la historia, junto a un coral rojo del decorado' },
      { src: '/assets/noticias/escaleritas-2019/si-los-peces-hablaran-escaleritas-2019-rey-neptuno-y-sr-tentaculus.webp', ancho: 1200, alto: 800, pie: 'la misión del Sr. Tentáculus', alt: 'El Rey Neptuno, con tridente y cola de sirena, frente al Sr. Tentáculus, que sostiene un pulpo dorado, bajo los focos azules' },
      { src: '/assets/noticias/escaleritas-2019/si-los-peces-hablaran-escaleritas-2019-bella-azul-dona-paciencia-y-rey-neptuno.webp', ancho: 1200, alto: 800, pie: 'liberando del plástico a doña Paciencia', alt: 'Bella Azul, con peluca azul, sostiene el plástico blanco que ha quitado a doña Paciencia, la tortuga, junto al Rey Neptuno con su corona, en el escenario del Centro Parroquial de Escaleritas' },
      { src: '/assets/noticias/escaleritas-2019/si-los-peces-hablaran-escaleritas-2019-medusa-v2.webp', ancho: 1200, alto: 800, pie: 'hasta las medusas piden ayuda…', alt: 'Una bailarina con malla brillante levanta una medusa blanca sobre su cabeza delante de una pantalla con el fondo marino' },
    ],
  },

  // Fotos de WhatsApp del 4 nov 2025 (Descargas › PHOTO-2025-11-04-*). Solo para la noticia, no para /galeria:
  // no tienen calidad para eso (Sandra, 7 dic 2026). La sala, de espaldas.
  'rumbo-a-la-palma': {
    titulo: 'navegando hasta La Palma',
    // Tras el vídeo de doña Paciencia: vídeos antes que fotos, gracias al final (Sandra, 18 dic 2026).
    tras: 'palabra de tortuga',
    fotos: [
      // Orden de la jornada (Sandra, 18 dic 2026): Bella Azul con los carteles, la sala vacía esperando
      // (captura de Sandra de CELESTE › Puntallana › MVI_0319), la sala llena y el final con doña Paciencia.
      { src: '/assets/noticias/puntallana-2025/1-decorado.webp', ancho: 1200, alto: 900, pie: 'antes de zarpar', alt: 'Sandra Santa Cruz, como Bella Azul, en el escenario de la Casa de la Cultura de Puntallana entre rocas, neumáticos, libros apilados y carteles sobre el plástico en el mar' },
      { src: '/assets/noticias/puntallana-2025/si-los-peces-hablaran-puntallana-2025-sala-vacia-mvi-0319.webp', ancho: 1200, alto: 900, pie: 'ansiosos por comenzar', alt: 'La sala de la Casa de la Cultura de Puntallana vacía antes de la función, con las sillas preparadas, el escenario iluminado en azul y el logotipo de Si los peces hablaran… en la pantalla' },
      { src: '/assets/noticias/puntallana-2025/2-sala-llena.webp', ancho: 1200, alto: 900, pie: 'todos a una por el mar', alt: 'La sala de la Casa de la Cultura de Puntallana llena de escolares, vista desde atrás, con el escenario iluminado en azul, una pantalla con el fondo marino y la pancarta «¡No a la basura, el mar no se contamina!»' },
      { src: '/assets/noticias/puntallana-2025/4-dona-paciencia.webp', ancho: 1200, alto: 900, pie: 'misión cumplida', alt: 'Al terminar la función, Sandra Santa Cruz, como Bella Azul, sonríe junto a doña Paciencia, la tortuga gigante, ante la pancarta «¡No a la basura, el mar no se contamina!»' },
    ],
  },
  // Fotos de WhatsApp del 7 jun 2024 (Descargas › «…Ciudad Alta…PHOTO-2024-06-08/22-*»; el «2023» del nombre es un error: Sandra confirma 2024, 12 dic 2026).
  // Elegidas por Sandra (12 dic 2026): 4 de 6; fuera los peces de luz (oscura) y el alumnado de espaldas. El mural y la barca son de dic 2023.
  // Presentación oficial del cuento, 3 dic 2019. Fotos de Ethel Bartrán (Drive › POEMA DEL MAR_wetransfer-912d07, versiones -2 de 900×600,
  // no hay más grandes). Elegidas entre las 222 sin repetir las de la web (15 dic 2026, pendiente de aprobar por Sandra).
  'segunda-edicion-del-cuento': [{
    titulo: 'la 2.ª edición, a la orilla',
    tras: 'No es una idea. Es una inquietud real',
    credito: 'Fotos: Ethel Bartrán',
    fotos: [
      { src: '/assets/noticias/segunda-edicion-del-cuento/si-los-peces-hablaran-segunda-edicion-ninguna-especie-merece-vivir-entre-basura-img-5764.webp', ancho: 1440, alto: 1080, pie: 'una llamada a actuar, junto al mar', alt: 'El cuento abierto sobre una roca junto al mar, por la página que dice «Ninguna especie merece vivir entre basura. ¡¡Actúa para evitarlo!!»' },
      { src: '/assets/noticias/segunda-edicion-del-cuento/si-los-peces-hablaran-segunda-edicion-su-lector-mas-pequeno-img-5535.webp', ancho: 1440, alto: 1080, pie: 'Noah, su lector más pequeño', alt: 'Noah, un bebé tumbado en la arena sonríe ante el cuento abierto' },
      { src: '/assets/noticias/segunda-edicion-del-cuento/si-los-peces-hablaran-segunda-edicion-entre-caballitos-de-mar-img-5334.webp', ancho: 1440, alto: 1080, pie: 'Bubli, a sus pies', alt: 'Los pies de un bebé sobre la página del cuento en la que aparece Bubli, el caballito de mar' },
      { src: '/assets/noticias/segunda-edicion-del-cuento/si-los-peces-hablaran-segunda-edicion-el-cuento-junto-al-mar-img-5788.webp', ancho: 1440, alto: 1080, pie: 'nuestro cuento, junto al mar', alt: 'La segunda edición del cuento apoyada en una roca, con la espuma de las olas al lado' },
    ],
  }, {
    titulo: 'donde todo empezó',
    tras: 'sin saber leer todavía.',
    texto: 'Ni la pandemia nos paró: con mascarilla y todo, el alumnado del Centro de Danza Sandra Santa Cruz, siempre implicado en dar a conocer nuestros mensajes, posó con la segunda edición. ¡Todo un orgullo!',
    fotos: [
      { src: '/assets/noticias/segunda-edicion-del-cuento/si-los-peces-hablaran-segunda-edicion-alumnado-del-centro-promo.webp', ancho: 1440, alto: 1080, pie: 'la 2.ª edición, en manos de grandes aliadas', alt: 'Alumnas del Centro de Danza Sandra Santa Cruz, con mascarilla, sostienen la segunda edición del cuento ante el cartel «A la venta 2.ª edición»' },
    ],
  }],
  'poema-del-mar': [{
    titulo: 'el mar, a un cristal de distancia',
    tras: 'gran cristal curvo de 36 metros',
    grande: true,
    fotos: [
      { src: '/assets/noticias/poema-del-mar-2019/si-los-peces-hablaran-poema-del-mar-2019-sala-llena.webp', ancho: 900, alto: 600, pie: '36 metros de mar', alt: 'El público, sentado en penumbra frente al gran cristal curvo del Deep Sea, con un tiburón y bancos de peces al otro lado' },
    ],
  }, {
    titulo: 'cada envase, una entrada',
    tras: 'acabaron desbordadas',
    fotos: [
      { src: '/assets/noticias/poema-del-mar-2019/si-los-peces-hablaran-poema-del-mar-2019-cada-peque-su-envase.webp', ancho: 900, alto: 600, pie: 'cada peque, su envase', alt: 'Varios peques echan sus envases de plástico en una cesta a la entrada del acuario' },
      { src: '/assets/noticias/poema-del-mar-2019/si-los-peces-hablaran-poema-del-mar-2019-cestas-desbordadas.webp', ancho: 900, alto: 600, pie: 'el plástico de una sola tarde', alt: 'Dos cestas desbordadas de botellas y envases de plástico, con más envases amontonados en el suelo' },
    ],
  }, {
    titulo: 'una tarde en el Deep Sea',
    tras: 'Arte y ciencia frente al gran cristal',
    fotos: [
      { src: '/assets/noticias/poema-del-mar-2019/si-los-peces-hablaran-poema-del-mar-2019-cola-en-la-entrada.webp', ancho: 900, alto: 600, pie: '¡la entrada, a rebosar!', alt: 'Una multitud espera ante las puertas de cristal del acuario, de noche, bajo las luces de Navidad' },
      { src: '/assets/noticias/poema-del-mar-2019/si-los-peces-hablaran-poema-del-mar-2019-que-ilusion-dona-paciencia.webp', ancho: 900, alto: 600, pie: '¡qué ilusión, doña Paciencia!', alt: 'Una asistente sonríe junto a doña Paciencia, la tortuga, ante el cartel de Si los peces hablaran… y el cristal del acuario' },
      { src: '/assets/noticias/poema-del-mar-2019/si-los-peces-hablaran-poema-del-mar-2019-el-tiburon-se-suma-al-baile.webp', ancho: 900, alto: 600, pie: '¡hasta un tiburón se sumó al baile!', alt: 'Un bañista con traje de rayas levanta en alto a una compañera con aletas mientras un tiburón pasa detrás del cristal del Deep Sea' },
      { src: '/assets/noticias/poema-del-mar-2019/si-los-peces-hablaran-poema-del-mar-2019-bailando-entre-peces-img-8398.webp', ancho: 900, alto: 600, pie: 'bailando entre peces de verdad', alt: 'Tres bailarines de blanco bailan ante el gran cristal del Deep Sea, con un banco de peces detrás y dos pelotas azules en el suelo' },
    ],
  }],
  'dia-mundial-de-los-oceanos-2024': {
    titulo: 'los más pequeños, grandes aliados del mar',
    tras: 'se abrió también al público general',
    fotos: [
      { src: '/assets/noticias/oceanos-2024/si-los-peces-hablaran-oceanos-2024-banistas.webp', ancho: 1200, alto: 900, pie: 'el plástico, cada vez más cerca', alt: 'Un bañista con traje de rayas rojas, doña Paciencia la tortuga y dos bañistas de rayas azules en el escenario de La Ballena, con un arrecife proyectado detrás y un muro de envases de plástico delante' },
      { src: '/assets/noticias/oceanos-2024/si-los-peces-hablaran-oceanos-2024-dona-paciencia-y-bella-azul.webp', ancho: 1200, alto: 900, pie: '¿qué le ha sucedido a doña Paciencia?', alt: 'Doña Paciencia, la tortuga gigante, de pie en el escenario mientras Bella Azul, con peluca azul, la escucha agachada a su lado' },
      { src: '/assets/noticias/oceanos-2024/si-los-peces-hablaran-oceanos-2024-escena-final.webp', ancho: 1200, alto: 900, pie: 'las mascarillas invaden el océano', alt: 'Bella Azul, doña Paciencia y varios personajes rodean a una niña en el centro del escenario de La Ballena, sobre el muro de envases de plástico' },
      { src: '/assets/noticias/oceanos-2024/si-los-peces-hablaran-oceanos-2024-saludo-final.webp', ancho: 1200, alto: 900, pie: 'el futuro, en manos de todos', alt: 'El alumnado más menudo del Centro de Danza Sandra Santa Cruz, con tutús amarillos, saluda junto a los personajes bajo el logotipo de Si los peces hablaran…, mientras el público lo graba con el móvil' },
    ],
  },
  // Fotos del espectáculo (Descargas › «FOTOS SLPH- DMO 2026_ JESÚS ARENCIBIA»). Solo escenario, sin público (6 dic 2026).
  'dia-mundial-de-los-oceanos-2026': [
    // El busto era la portada; pasa aquí, tras la introducción (Sandra, 22 dic 2026). Jesús Arencibia (1911-1993), pintor y muralista de Tamaraceite (RTVC, LPA Cultura).
    {
      titulo: 'Jesús Arencibia, en buena compañía',
      tras: 'todos los días serían el Día de los Océanos',
      texto: 'El espacio lleva el nombre del pintor y muralista de Tamaraceite, y su busto no quiso perderse la foto con nuestro cuento.',
      fotos: [
        { src: '/assets/noticias/jesus-arencibia-2026/si-los-peces-hablaran-busto-jesus-arencibia.webp', ancho: 1200, alto: 900, pie: 'bronce de José de Armas Medina, 1982', alt: 'Busto de bronce de Jesús Arencibia, obra de José de Armas Medina (1982), junto al cuento Si los peces hablaran…' },
      ],
    },
    {
    titulo: 'el océano entró en escena… y salió a saludar',
    tras: 'aprendiendo a cuidar tu propio futuro',
    credito: 'Fotos del escenario: LPA Cultura (Ayuntamiento de Las Palmas de Gran Canaria) · Photocall: Si los peces hablaran…',
    // Arriba, el escenario (fotos de LPA Cultura); abajo, el photocall (tarjeta de la cámara de Sandra). Hay autorización
    // del alumnado del Centro y de Marta, la madre de Noa (6-7 dic 2026).
    fotos: [
      // La ola pasa a ser la portada de la noticia (Sandra, 22 dic 2026); en su lugar, la medusa de LPA Cultura (foto 02).
      { src: '/assets/noticias/jesus-arencibia-2026/si-los-peces-hablaran-medusa-suelo-lpa-02.webp', ancho: 1200, alto: 800, pie: '¿medusa o bolsa de plástico?', alt: 'Una bailarina vestida de medusa, con el paraguas de flecos, se apoya en el suelo del escenario ante el mar proyectado' },
      { src: '/assets/noticias/jesus-arencibia-2026/3-liberando-a-dona-paciencia.webp', ancho: 1200, alto: 800, pie: 'liberando a doña Paciencia del plástico', alt: 'Un bañista con traje de rayas rojas le quita una bolsa de plástico a doña Paciencia, la tortuga, ante un arrecife de coral proyectado' },
      { src: '/assets/noticias/jesus-arencibia-2026/5-alumnado-centro.webp', ancho: 1200, alto: 800, pie: 'el Centro de Danza, una vez más', alt: 'Alumnas del Centro de Danza Sandra Santa Cruz posan en el photocall con los personajes de Si los peces hablaran…, ante la pancarta «¡No a la basura, el mar no se contamina!»' },
      // La de Noa sale ya en muchas noticias: aquí, el abrazo de doña Paciencia (Sandra, 22 dic 2026; el niño y su madre son espectadores).
      { src: '/assets/noticias/jesus-arencibia-2026/si-los-peces-hablaran-dona-paciencia-abrazo-img-1639.webp', ancho: 1200, alto: 800, pie: 'el abrazo de doña Paciencia', alt: 'Doña Paciencia, la tortuga, abraza a un niño en el photocall, junto a su madre, Bella Azul y Gotita Saltarina con su marioneta' },
    ],
    },
  ],
  // Foto de Drive (TOBÍAS › Doña Paciencia › para Noticias). Sandra tiene la autorización del alumnado
  // (6 dic 2026). Sandra buscará más fotos de 2018.
  'arucas-y-el-mar-2018': {
    titulo: 'el compromiso del alumnado del Centro de Danza Sandra Santa Cruz',
    texto: 'Las alumnas de Predanza I y II se convirtieron en peces de colores para contar, junto a Bella Azul y doña Paciencia, lo que sufre el mar.',
    fotos: [
      { src: '/assets/noticias/arucas-y-el-mar-2018/paseo-alumnas.webp', ancho: 1200, alto: 855, pie: 'frente al mar de Bañaderos', alt: 'Bella Azul, tres alumnas de Predanza con peces de colores y doña Paciencia en el paseo marítimo de Bañaderos, con el mar detrás' },
    ],
  },
  // Fotos de la Concejalía de Medio Ambiente de Arucas y del equipo (correos de sep-oct 2017). Sin caras
  // de menores: la del micrófono va recortada por abajo (6 dic 2026).
  'arucas-y-el-mar-2017': {
    titulo: 'un domingo junto al mar',
    tras: 'pensando ya en el Día Municipal del Reciclaje',
    // La portada es de Ciencias del Mar; Sandra tiene su autorización (6 dic 2026).
    credito: 'Portada: Proyecto Microtrofic (Ciencias del Mar, ULPGC)',
    fotos: [
      { src: '/assets/noticias/arucas-y-el-mar-2017/2-bella-azul-microfono.webp', ancho: 1200, alto: 750, pie: 'Bella Azul y doña Paciencia, en el paseo', alt: 'Bella Azul, con el micrófono, y doña Paciencia, la tortuga, en el paseo marítimo de Bañaderos durante la IV Feria Arucas y el Mar' },
      { src: '/assets/noticias/arucas-y-el-mar-2017/1-ciencias-del-mar.webp', ancho: 1200, alto: 750, pie: 'primer encuentro con Ciencias del Mar', alt: 'Doña Paciencia y Bella Azul con investigadoras ante el panel de un grupo de investigación marina de la Universidad de Las Palmas de Gran Canaria' },
      { src: '/assets/noticias/arucas-y-el-mar-2017/3-microscopios-ethel.webp', ancho: 1200, alto: 750, pie: 'las fotos de Ethel, un año antes de Vigilia', alt: 'Stand de la Universidad de Las Palmas de Gran Canaria con microscopios, una revista sobre microplásticos y fotografías de Ethel Bartrán colgadas, con el mar al fondo' },
      // La portada vuelve a ser la de Ciencias del Mar (hay autorización, Sandra, 6 dic 2026); el grupo pasa aquí.
      { src: '/assets/noticias/arucas-y-el-mar-2017/4-grupo-cartel.webp', ancho: 1200, alto: 750, pie: 'en familia con Medio Ambiente', alt: 'Bella Azul, doña Paciencia y el equipo, con el personal de la Concejalía de Medio Ambiente de Arucas, junto al cartel de Arucas y el Mar en el paseo de Bañaderos, con el mar detrás' },
    ],
  },
  // Fotos de Ethel Bartrán (Drive › ACADEMIA GENERAL › 3 R + 1 › FOTOS, 20 abr 2018). Sin caras de menores:
  // la de la catedral va recortada para dejar fuera a los niños (6 dic 2026).
  'expo-recicla-2018': {
    titulo: 'una tarde de 3R+1 en Arucas',
    tras: 'si no sembramos, no recogemos',
    credito: 'Fotos: Ethel Bartrán',
    fotos: [
      { src: '/assets/noticias/expo-recicla-2018/1-catedral.webp', ancho: 1200, alto: 800, pie: '3R+1, a los pies de la catedral', alt: 'Cartel de 3R+1 con las letras de colores del arcoíris y la bandera del Centro de Danza Sandra Santa Cruz, con la iglesia de San Juan Bautista de Arucas al fondo' },
      { src: '/assets/noticias/expo-recicla-2018/2-pinza-arcoiris.webp', ancho: 1200, alto: 800, pie: 'el arcoíris de un futuro mejor', alt: 'Pinza de madera pintada con los colores del arcoíris sobre el mantel rojo, junto al logo de 3R+1' },
      { src: '/assets/noticias/expo-recicla-2018/3-rana-rollos.webp', ancho: 1200, alto: 800, pie: 'segunda vida para un rollo de papel', alt: 'Rana verde hecha con un rollo de papel higiénico reutilizado, en una caja de fruta sobre una escalera de madera' },
      { src: '/assets/noticias/expo-recicla-2018/4-manos-a-la-obra.webp', ancho: 1200, alto: 800, pie: 'manos a la obra', alt: 'Diseño de papel decorado con corona, corazones, serpentinas y el logo de 3R+1 sobre la mesa del taller' },
    ],
    // Carrete (Sandra, 6 dic 2026): detalles del taller, sin caras de menores.
    tira: {
      titulo: 'la cuarta erre, en detalle',
      fotos: [
        // Personas y trabajo alternados con detalles; nunca dos de lápices seguidas (Sandra, 6 dic 2026).
        { src: '/assets/noticias/expo-recicla-2018/carrete/01-plaza.webp', alt: 'La Plaza de Arucas llena de carpas blancas de Expo-Recicla bajo un cielo con nubes' },
        { src: '/assets/noticias/expo-recicla-2018/carrete/08-recortando.webp', alt: 'Una monitora del Centro de Danza recorta con tijeras el logo de 3R+1 pintado con los colores del arcoíris' },
        { src: '/assets/noticias/expo-recicla-2018/carrete/02-botella.webp', alt: 'Botella de plástico reutilizada como portalápices, con el cartel de 3R+1 detrás' },
        { src: '/assets/noticias/expo-recicla-2018/carrete/09-disenando.webp', alt: 'Una niña, de espaldas, decora su diseño de papel con purpurina, una corona y el logo de 3R+1' },
        { src: '/assets/noticias/expo-recicla-2018/carrete/05-escaleras.webp', alt: 'Escaleras de madera con diseños de papel y figuras de materiales reutilizados colgadas con pinzas' },
        { src: '/assets/noticias/expo-recicla-2018/carrete/04-pinzas.webp', alt: 'Vaso con recortes y pinzas de madera pintadas con los colores del arcoíris' },
        { src: '/assets/noticias/expo-recicla-2018/carrete/10-creando.webp', alt: 'Un niño, de espaldas, monta una figura con un rollo de cartón y tapones reutilizados' },
        { src: '/assets/noticias/expo-recicla-2018/carrete/06-manos.webp', alt: 'Unas manos adultas ayudan a pegar purpurina sobre un diseño de papel' },
        { src: '/assets/noticias/expo-recicla-2018/carrete/07-carpas.webp', alt: 'Fila de carpas de Expo-Recicla con el público recorriendo los puestos' },
      ],
      enlace: { href: 'https://www.muchomasquedanza.com/expo-recicla-2018/', texto: 'La historia completa, en el Centro de Danza' },
    },
  },
  // Fotos que Sandra envió a Jaime (correo «Alisios», 14 ene 2020; tomadas el 4 ene 2020). Sin caras de menores.
  'firma-en-alisios': {
    titulo: 'una tarde de Reyes con sabor a mar',
    tras: 'la dulce doña Teresa',
    fotos: [
      { src: '/assets/noticias/alisios-2020/1-reyes-43.webp', ancho: 1200, alto: 900, pie: 'doña Paciencia, con los Reyes Magos', alt: 'Doña Paciencia posa con los tres Reyes Magos ante un gran pez de colores en el Centro Comercial Alisios' },
      { src: '/assets/noticias/alisios-2020/2-carpa-43.webp', ancho: 1200, alto: 900, pie: 'con su madre, Teresa, la abuela del cuento', alt: 'Sandra Santa Cruz y su madre, Teresa, que inspiró a la abuela del cuento, junto al cartel de Si los peces hablaran… y doña Paciencia, en la carpa de El Libro Técnico' },
      { src: '/assets/noticias/alisios-2020/5-alumna-43.webp', ancho: 1200, alto: 900, pie: 'con una alumna de su Centro de Danza', alt: 'Sandra Santa Cruz abraza a una alumna del Centro de Danza junto al cartel de Si los peces hablaran…, en la carpa de El Libro Técnico' },
      { src: '/assets/noticias/alisios-2020/3-cuento-43.webp', ancho: 1200, alto: 900, pie: 'descubriendo Si los peces hablaran…', alt: 'Cuatro niños, de espaldas, miran una doble página del cuento con un caballito de mar' },
      { src: '/assets/noticias/alisios-2020/7-pez-43.webp', ancho: 1200, alto: 900, pie: 'un abrazo al pez gigante', alt: 'Doña Paciencia abraza el gran pez de colores de la entrada del Centro Comercial Alisios' },
      { src: '/assets/noticias/alisios-2020/4-tiovivo-cuento.webp', ancho: 1200, alto: 900, pie: 'concienciando hasta en el tiovivo', alt: 'Doña Paciencia junto al tiovivo navideño de Alisios, con el cuento apoyado en la valla' },
    ],
  },
  // Fotos de Macu García Expósito (WhatsApp, 21 may 2019): el profesorado cuelga los dibujos del concurso.
  'concurso-slph': {
    titulo: 'pasillos llenos de Tentáculus',
    fotos: [
      { src: '/assets/noticias/concurso-2019/si-los-peces-hablaran-concurso-colgando.webp', ancho: 900, alto: 675, pie: 'el primer Tentáculus, a la pared', alt: 'Una profesora cuelga un dibujo del Sr. Tentáculus en la pared del pasillo de un colegio' },
      { src: '/assets/noticias/concurso-2019/si-los-peces-hablaran-concurso-entre-dos.webp', ancho: 900, alto: 675, pie: 'entre dos, más rápido', alt: 'Dos profesoras cuelgan dibujos de pulpos en la pared morada de un pasillo escolar' },
      { src: '/assets/noticias/concurso-2019/3-seleccion.webp', ancho: 1200, alto: 900, pie: 'la difícil tarea de elegir', alt: 'Dos profesoras revisan los dibujos del concurso sobre una mesa llena de láminas' },
      { src: '/assets/noticias/concurso-2019/4-pared.webp', ancho: 1200, alto: 900, pie: 'cada dibujo, un premio', alt: 'Pared de un pasillo escolar cubierta de dibujos de pulpos de colores' },
    ],
    tira: {
      titulo: 'la primera selección de bocetos',
      fotos: [
        { src: '/assets/noticias/concurso-2019/bocetos/tentaculus-04.webp', alt: 'Sr. Tentáculus 4 del concurso, con tortuga y basura dibujada' },
        { src: '/assets/noticias/concurso-2019/bocetos/tentaculus-05.webp', alt: 'Sr. Tentáculus 5 del concurso, entre algas, con basura dibujada' },
        { src: '/assets/noticias/concurso-2019/bocetos/tentaculus-06.webp', alt: 'Sr. Tentáculus 6 del concurso, con pompones, abalorios y «no plástico» escrito con arena' },
        { src: '/assets/noticias/concurso-2019/bocetos/tentaculus-08.webp', alt: 'Sr. Tentáculus 8 del concurso, con algodón, abalorios, limpiapipas y arena' },
        { src: '/assets/noticias/concurso-2019/bocetos/tentaculus-09.webp', alt: 'Sr. Tentáculus 9 del concurso, hecho con legumbres, pasta y algodón' },
        { src: '/assets/noticias/concurso-2019/bocetos/tentaculus-64.webp', alt: 'Sr. Tentáculus 64 del concurso, con abalorios, anillas y fotos reales de la contaminación marina, y un texto escrito por su autor' },
        { src: '/assets/noticias/concurso-2019/bocetos/tentaculus-11.webp', alt: 'Sr. Tentáculus 11 del concurso, con pompones, algodón, limpiapipas y garbanzos' },
        { src: '/assets/noticias/concurso-2019/bocetos/tentaculus-12.webp', alt: 'Sr. Tentáculus 12 del concurso, entre burbujas, con una red' },
        { src: '/assets/noticias/concurso-2019/bocetos/tentaculus-44.webp', alt: 'Sr. Tentáculus 44 del concurso, hecho con semillas y estrellas' },
        { src: '/assets/noticias/concurso-2019/bocetos/tentaculus-62.webp', alt: 'Sr. Tentáculus 62 del concurso, de colores del arcoíris con una nube de algodón' },
      ],
      enlace: { href: 'https://www.flickr.com/photos/105927613@N05/albums/72157708752846193/', texto: 'Ver todos en Flickr' },
    },
  },
  // Fotos de Drive («Eventos_Arguineguín…» y carpeta «Macu Garcia», dic 2018). Sandra confirma que se
  // pueden usar (6 dic 2026).
  'biblioteca-publica-municipal-de-mogan': {
    titulo: 'primera parada: Arguineguín',
    tras: 'Seis días después, la experiencia se repetía',
    fotos: [
      // Foto de Macu (14 dic 2018), mejor que la anterior tomada de lejos (Sandra, 6 dic 2026).
      { src: '/assets/noticias/mogan-2018/0-bella-azul-escenario-macu.webp', ancho: 1200, alto: 900, pie: 'Bella Azul abre la función', alt: 'Bella Azul, con los brazos abiertos, en el escenario de la carpa de Arguineguín, ante la pantalla de Si los peces hablaran…, la tortuga, el delfín y el cartel, con los escolares sentados de espaldas' },
      { src: '/assets/noticias/mogan-2018/1-aplausos.webp', ancho: 1024, alto: 768, pie: '150 escolares, todo aplausos', alt: 'Escolares del CEIP Playa de Arguineguín aplauden sentados en sus sillas durante la función' },
      { src: '/assets/noticias/mogan-2018/2-bella-azul-macu-paciencia-centrada.webp', ancho: 1024, alto: 768, pie: 'Bella Azul, Macu García y doña Paciencia', alt: 'Bella Azul, Macu García Expósito, vicedirectora del CEIP Playa de Arguineguín, y doña Paciencia junto al cartel de Si los peces hablaran…' },
      { src: '/assets/noticias/mogan-2018/3-conga.webp', ancho: 1024, alto: 768, pie: 'y al final, ¡a bailar!', alt: 'Doña Paciencia, Bella Azul y el alumnado bailan en fila, en conga, delante del escenario de Arguineguín' },
    ],
  },
  // Fotos de Drive («Eventos_Biblioteca de Arucas…», cámara: 20 dic 2018). Escolares solo de espaldas.
  'biblioteca-municipal-de-arucas': {
    titulo: 'seis días después, Arucas',
    tras: 'La semilla no se quedó ahí',
    fotos: [
      // Orden de Sandra (6 dic 2026): Bella Azul, los peces, la función y el público.
      // Horizontal: en las galerías no se mezclan verticales y horizontales (Sandra, 6 dic 2026).
      { src: '/assets/noticias/arucas-2018/si-los-peces-hablaran-arucas-2018-bella-azul-rollup.webp', ancho: 1200, alto: 800, pie: 'Bella Azul, en la biblioteca', alt: 'Bella Azul junto al roll-up de Si los peces hablaran… con el lema «¡No a la basura, el mar no se contamina!» y el delfín del cuento en la Biblioteca de Arucas' },
      // Google Photos de Sandra (20 dic 2018, 11:47), sin la pantalla de arriba (6 dic 2026).
      { src: '/assets/noticias/arucas-2018/si-los-peces-hablaran-arucas-2018-red-peces.webp', ancho: 1200, alto: 800, pie: 'el mar les habló nada más llegar', alt: 'Decorado de redes, neumáticos y bolsas de basura con peces de colores en el suelo del auditorio, junto al photocall #ArucasCultura del Ayuntamiento de Arucas' },
      { src: '/assets/noticias/arucas-2018/2-bella-azul-escena.webp', ancho: 1200, alto: 798, pie: 'gran conexión con los escolares', alt: 'Doña Paciencia y Bella Azul en el escenario del auditorio de la Biblioteca de Arucas, ante escolares sentados de espaldas' },
      { src: '/assets/noticias/arucas-2018/1-equipo-biblioteca.webp', ancho: 1200, alto: 798, pie: 'SLPH también conquistó al público adulto', alt: 'Tres mujeres del público con diademas de algas posan con Bella Azul y doña Paciencia junto al cartel de Si los peces hablaran… en la Biblioteca de Arucas' },
    ],
  },
  // Fotos de Museos del Cabildo (correo de Luz Fleitas, 30 jul 2025). Hay autorización para el
  // alumnado del CEIP Príncipe de Asturias (Sandra, 5 dic 2026). Originales en Drive › Prensa escrita.
  'oceanos-2025-museo-leon-y-castillo': {
    titulo: 'SLPH llena de mar la Casa-Museo',
    tras: 'contribuyeron al desarrollo de Gran Canaria',
    fotos: [
      { src: '/assets/noticias/leon-y-castillo-2025/si-los-peces-hablaran-leon-y-castillo-patio-red.webp', ancho: 900, alto: 1200, pie: 'dejando huella en cada visitante', alt: 'Red de pesca cargada de botellas y envases de plástico colgada sobre el patio de la Casa-Museo León y Castillo' },
      { src: '/assets/noticias/leon-y-castillo-2025/si-los-peces-hablaran-leon-y-castillo-peces-espada.webp', ancho: 900, alto: 1200, pie: 'los peces espada y Bella Azul', alt: 'Dos peces espada con tutú negro y espada y Bella Azul en escena, ante la pantalla y una pared de bloques de plástico' },
      { src: '/assets/noticias/leon-y-castillo-2025/5-actividad.webp', ancho: 900, alto: 1200, pie: 'Colorines pide estar atentos a la pantalla', alt: 'El alumnado sigue la representación, con la pantalla y los bloques de plástico al fondo' },
      { src: '/assets/noticias/leon-y-castillo-2025/6-retrato.webp', ancho: 900, alto: 1200, pie: 'junto a Fernando León y Castillo', alt: 'Retrato pintado de Fernando León y Castillo junto al cartel de Si los peces hablaran… y una papelera de reciclaje' },
    ],
  },
  // Biblioteca Municipal Dolores Campos-Herrero, 12 dic 2023: las dos fotos de la Galería (eventos/04 y momentos/08,
  // esta con la cara de la niña del público difuminada). Las dos en 4:3: la 04 recortada por la izquierda, para que se vea el padre con su hijo de la derecha (Sandra: nada de mezclar tamaños). Van tras el párrafo de la niña (Sandra, 15 dic 2026).
  // Día Mundial de los Océanos, Facultad de Ciencias del Mar, 7 jun 2019 (CELESTE, «Día Mundial de los Océanos 20219 Ciencias del Mar»)
  'dia-mundial-de-los-oceanos': {
    titulo: 'por una Facultad libre de plástico',
    tras: 'todas las botellas estaban en alto',
    fotos: [
      { src: '/assets/noticias/oceanos-2019/si-los-peces-hablaran-oceanos-2019-sala-llena.webp', ancho: 1200, alto: 900, pie: 'la sala de grados, llena', alt: 'La sala de grados de la Facultad de Ciencias del Mar, llena y con gente de pie al fondo, con doña Paciencia junto a la mesa' },
      { src: '/assets/noticias/oceanos-2019/si-los-peces-hablaran-oceanos-2019-dona-paciencia.webp', ancho: 1200, alto: 900, pie: 'doña Paciencia no se lo pierde', alt: 'Doña Paciencia, la tortuga, de pie entre el público de la sala de grados, ante la pantalla' },
      { src: '/assets/noticias/oceanos-2019/si-los-peces-hablaran-oceanos-2019-vigilia-al-oceano.webp', ancho: 1200, alto: 900, pie: '“Vigilia al Océano”', alt: 'Visitantes recorren en el hall de la Facultad la exposición fotográfica Vigilia al Océano, de Ethel Bartrán' },
      { src: '/assets/noticias/oceanos-2019/si-los-peces-hablaran-oceanos-2019-botellas-en-alto.webp', ancho: 1200, alto: 900, pie: '¡botellas en alto!', alt: 'Foto de grupo en el hall de la Facultad: alumnado y profesorado levantan sus botellas reutilizables, con doña Paciencia a la derecha' },
    ],
  },
  // XXXVII aniversario de la Facultad de Ciencias del Mar, 22 nov 2019 (CELESTE, «CIENCIAS DEL MAR 22-11-19»)
  'facultad-de-ciencias-del-mar': {
    titulo: 'de musical a cuento',
    tras: 'costumbres de toda la familia',
    fotos: [
      { src: '/assets/noticias/facultad-2019/si-los-peces-hablaran-facultad-2019-como-nacio-el-cuento.webp', ancho: 1200, alto: 900, pie: '¿cómo nació el cuento?', alt: 'Sandra Santa Cruz presenta junto a la pantalla, en la sala de grados de la Facultad de Ciencias del Mar' },
      { src: '/assets/noticias/facultad-2019/si-los-peces-hablaran-facultad-2019-primeras-paginas.webp', ancho: 1200, alto: 900, pie: 'primeras páginas', alt: 'Personas del público hojean el cuento Si los peces hablaran… en la sala de grados' },
      { src: '/assets/noticias/facultad-2019/si-los-peces-hablaran-facultad-2019-sala-de-grados.webp', ancho: 1200, alto: 900, pie: 'en la sala de grados', alt: 'Foto de grupo en la sala de grados de la Facultad de Ciencias del Mar de la ULPGC' },
      { src: '/assets/noticias/facultad-2019/si-los-peces-hablaran-facultad-2019-juntos-por-el-mar.webp', ancho: 1200, alto: 900, pie: 'juntos por el mar', alt: 'Roll-ups de la Universidad de Las Palmas de Gran Canaria y de Si los peces hablaran…, uno junto al otro' },
    ],
  },
  'biblioteca-dolores-campos-herrera': {
    titulo: 'entre libros y redes',
    tras: 'se unió a nosotros',
    fotos: [
      { src: '/assets/noticias/biblioteca-dolores-campos-2023/si-los-peces-hablaran-biblioteca-dolores-campos-charlando-con-dona-paciencia-v2.webp', ancho: 1500, alto: 1125, pie: 'charlando con doña Paciencia', alt: 'Sandra Santa Cruz conversa con doña Paciencia, la tortuga, ante el público sentado, entre redes de pesca con botellas de plástico colgando en la Biblioteca Municipal Dolores Campos-Herrero' },
      { src: '/assets/noticias/biblioteca-dolores-campos-2023/si-los-peces-hablaran-biblioteca-dolores-campos-lo-vamos-a-conseguir.webp', ancho: 1500, alto: 1125, pie: '¡lo vamos a conseguir!', alt: 'El alumnado del Centro de Danza Sandra Santa Cruz, con peces de colores en alto, bajo la pancarta “¡¡No a la basura, el mar no se contamina!!”; delante, una niña pequeña del público que se ha unido a ellos' },
    ],
  },
  // Permiso de Marta, la madre de Noa (confirmado por Sandra, 1 dic 2026)
  // Día Mundial de los Océanos 2021, taller online con la Consejería de Educación y Juventud del Cabildo (8 jun 2021).
  // Fotos del blog del Centro (muchomasquedanza.com/consejeria-de-educacion y /dia-mundial-de-los-oceanos-2021); Noa, alumna del Centro.
  'consejeria-de-educacion': {
    tras: 'esta vez con el musical', // agradecimientos después de las fotos (Sandra, 17 dic 2026)
    titulo: 'la imagen del taller',
    fotos: [
      { src: '/assets/noticias/oceanos-2021/si-los-peces-hablaran-oceanos-2021-noa-lista-para-grabar-img-0108.webp', ancho: 1200, alto: 800, pie: 'Noa, con tres años', alt: 'Noa, con tres años, sentada en el suelo del estudio del Centro de Danza Sandra Santa Cruz con una bandeja de tapones reciclados y luces' },
      { src: '/assets/noticias/oceanos-2021/si-los-peces-hablaran-oceanos-2021-noa-y-su-corazon-azul.webp', ancho: 1200, alto: 800, pie: 'y su corazón azul', alt: 'Noa sonríe junto a una gran portada de Si los peces hablaran… con un pequeño corazón azul de material reciclado en la mano' },
    ],
  },
  // Día Mundial de los Océanos 2022, Auditorio de Teror (8 jun 2022). Fotos del blog del Centro (/educacion-vs-contaminacion).
  // Sin la de los niños con sus peces en la puerta: se lee el nombre de un colegio, y la Consejería pidió no difundir la lista (correo 2 jun 2022).
  // Photocall: Olaia Morán en el centro (Sandra, 17 dic 2026); Sabina Estévez a la izquierda (descripción de la foto en el blog del Centro).
  'rumbo-a-la-isla-bonita': {
    tras: 'allí estaremos',
    titulo: 'la función empezaba desde la puerta',
    fotos: [
      { src: '/assets/noticias/tijarafe-2026/si-los-peces-hablaran-tijarafe-2026-la-entrada-img-1560.webp', ancho: 1200, alto: 800, pie: 'antes de entrar, ya en el mar', alt: 'Entrada de la Casa de la Cultura de Tijarafe con el roll-up de Si los peces hablaran…, redes de pesca y barriles amarillos' },
      { src: '/assets/noticias/tijarafe-2026/si-los-peces-hablaran-tijarafe-2026-la-red-de-la-escalera-img-1562.webp', ancho: 1200, alto: 800, pie: 'el plástico lo invade todo', alt: 'Escalera con una red de pesca llena de botellas y plásticos colgados como decorado' },
      { src: '/assets/noticias/tijarafe-2026/si-los-peces-hablaran-tijarafe-2026-la-tripulacion-photo-20260608.webp', ancho: 1200, alto: 800, pie: 'la tripulación, a punto', alt: 'El elenco posa con los brazos abiertos en el escenario, delante del logo de Si los peces hablaran…' },
      { src: '/assets/noticias/tijarafe-2026/si-los-peces-hablaran-tijarafe-2026-el-escenario-listo-img-1555.webp', ancho: 1200, alto: 800, pie: 'todo listo para zarpar', alt: 'Escenario preparado, con un arrecife de coral en la pantalla y un muro de plásticos delante' },
    ],
  },
  'dia-mundial-de-los-oceanos-2022': {
    tras: 'Y lo vivido en Teror lo confirma', // agradecimientos después de las fotos (Sandra, 17 dic 2026)
    titulo: 'así fue en Teror',
    fotos: [
      { src: '/assets/noticias/oceanos-2022/si-los-peces-hablaran-oceanos-2022-el-lema-en-el-hall.webp', ancho: 1200, alto: 800, pie: 'nuestro lema los recibía', alt: 'El hall del Auditorio de Teror con la pancarta “¡¡No a la basura, el mar no se contamina!!”, bidones, neumáticos y redes, y plásticos colgados del techo' },
      { src: '/assets/noticias/oceanos-2022/si-los-peces-hablaran-oceanos-2022-sabina-estevez-olaia-moran-y-sergio-nuez.webp', ancho: 1200, alto: 800, pie: 'Sabina Estévez, Olaia Morán y Sergio Nuez', alt: 'La concejala Sabina Estévez, la consejera Olaia Morán y el alcalde Sergio Nuez en el hall, entre el cartel de Si los peces hablaran… y el del programa Granca-Educa' },
      { src: '/assets/noticias/oceanos-2022/si-los-peces-hablaran-oceanos-2022-sus-peces-en-primera-fila.webp', ancho: 1200, alto: 800, pie: 'sus peces, en primera fila', alt: 'El patio de butacas del Auditorio de Teror lleno de escolares; en las primeras filas, varios niños sostienen sus peces hechos con brics' },
      { src: '/assets/noticias/oceanos-2022/si-los-peces-hablaran-oceanos-2022-noa-en-escena.webp', ancho: 1200, alto: 800, pie: 'nuestra pequeña Betta, en escena', alt: 'Noa, con tutú blanco, baila de la mano de una bailarina vestida de azul ante la tortuga en el escenario del Auditorio de Teror' },
    ],
  },
  'radio-las-palmas-la-pequena-betta-2023': {
    titulo: 'detrás de los micrófonos',
    tras: 'pedir a los Reyes el cuento',
    fotos: [
      { src: '/assets/noticias/noa-2023/si-los-peces-hablaran-noa-2023-sandra-y-noa.webp', ancho: 900, alto: 1200, pie: 'Noa, con Asunción', alt: 'Noa, con los cascos puestos, abrazada por Asunción Benítez en la mesa del estudio de Radio Las Palmas' },
      { src: '/assets/noticias/noa-2023/3-las-tres-libro.webp', ancho: 900, alto: 1200, pie: 'y por fin llegó Sandra', alt: 'Asunción Benítez, Noa y Sandra Santa Cruz juntas en el estudio, con el cuento abierto' },
      { src: '/assets/noticias/noa-2023/4-abrazo.webp', ancho: 900, alto: 1200, pie: 'un abrazo a tres', alt: 'Asunción Benítez, Noa y Sandra Santa Cruz abrazadas en la mesa del estudio de Radio Las Palmas' },
      { src: '/assets/noticias/noa-2023/si-los-peces-hablaran-noa-2023-las-tres.webp', ancho: 900, alto: 1200, pie: 'Sandra, Noa y Asunción', alt: 'Sandra Santa Cruz, Noa con el cuento en las manos y Asunción Benítez ante el panel de Radio Las Palmas' },
    ],
  },
  // Colombia, 14 oct 2021: captura de StreamYard (correo «FOTOS» a Axel, 15 oct 2021), entera salvo el logo de StreamYard.
  // No hay más fotos ni la grabación (Sandra, 14 dic 2026). La portada (dibujo de Feinimar) se queda en pulpo.
  'v-festival-infantil-nacional-e-internacional-del-mar': {
    titulo: 'conectados con Santa Marta',
    tras: 'Feinimar fomenta la cultura',
    grande: true,
    fotos: [
      { src: '/assets/noticias/colombia-2021/si-los-peces-hablaran-colombia-2021-conversatorio.webp', ancho: 1180, alto: 340, pie: 'al otro lado de la pantalla, y del océano', alt: 'Videollamada del conversatorio: a la izquierda, el estudio de la Secretaría de Cultura de Santa Marta con el presentador y una niña; a la derecha, Sandra Santa Cruz sonriendo ante el cartel «El mar no se contamina»' },
    ],
  },
  // Fotos de Ethel Bartrán (Drive › SLPH COPIA DRIVE › CUEVA PINTADA_FOTOS ETHEL), elegidas con Sandra el 20 dic 2026.
  'museo-y-parque-arqueologico-cueva-pintada': {
    titulo: 'un recorrido por todo el museo',
    tras: '<p class="embed-pie">Cueva Pintada entre las olas',
    credito: 'Fotos: Ethel Bartrán',
    fotos: [
      { src: '/assets/noticias/cueva-pintada-2021/si-los-peces-hablaran-cueva-pintada-2021-escalera-red-basura-img-5673.webp', ancho: 1200, alto: 900, pie: 'bajando entre la basura', alt: 'Familias con mascarilla bajan la escalera del Museo Cueva Pintada bajo una red llena de botellas y plásticos' },
      { src: '/assets/noticias/cueva-pintada-2021/si-los-peces-hablaran-cueva-pintada-2021-danza-de-las-aletas-mirador-img-5865.webp', ancho: 1200, alto: 900, pie: 'la Danza de las Aletas, en el mirador', alt: 'Doña Paciencia, la tortuga, y dos bailarines con bañadores de rayas bailan de la mano en el mirador del museo, con luz azul' },
      { src: '/assets/noticias/cueva-pintada-2021/si-los-peces-hablaran-cueva-pintada-2021-publico-pasarela-img-5841.webp', ancho: 1200, alto: 900, pie: 'rumbo a la cueva', alt: 'Familias con mascarilla recorren la pasarela del Parque Arqueológico Cueva Pintada detrás de un actor que señala hacia el yacimiento' },
      { src: '/assets/noticias/cueva-pintada-2021/si-los-peces-hablaran-cueva-pintada-2021-pancarta-lema-casas-img-6119.webp', ancho: 1200, alto: 900, pie: 'y el lema, ante las casas', alt: 'Bailarines con peces de colores saludan ante las casas del poblado y la pancarta ¡No a la basura, el mar no se contamina!' },
    ],
  },
  // Gala Infantil del Carnaval de Las Palmas de Gran Canaria, 16 feb 2020. Fotos de Ethel (easystore › EVENTOS SLPH › VARIOS CARNAVAL ›
  // Fotos CARNAVAL LP 2020_Ethel), elegidas con Sandra el 20 dic 2026; la de Melani García es de WhatsApp (IMG-20200216-WA0092, recortada).
  'carnaval-de-las-palmas-de-g-c': [{
    titulo: 'el escenario del carnaval',
    tras: '<p class="embed-pie">una realidad hecha cuento',
    texto: 'Un escenario de cuento, con nuestro logo en la pantalla gigante: así empezaba la Gala Infantil.',
    fotos: [
      { src: '/assets/noticias/carnaval-2020/si-los-peces-hablaran-carnaval-2020-pantalla-7803.webp', ancho: 1500, alto: 1000, pie: 'nuestro mensaje, a lo grande', alt: 'Escenario de la Gala Infantil del Carnaval de Las Palmas de Gran Canaria 2020 en el Parque Santa Catalina, con el logo de Si los peces hablaran en la pantalla gigante' },
    ],
  }, {
    titulo: 'el mar, sobre el escenario',
    tras: '<p class="embed-pie">una realidad hecha cuento',
    credito: 'Fotos: Ethel Bartrán',
    fotos: [
      { src: '/assets/noticias/carnaval-2020/si-los-peces-hablaran-carnaval-2020-lorena-espejos-basura-7839.webp', ancho: 1500, alto: 1000, pie: 'Lorena, con la basura cada vez más cerca', alt: 'Lorena, con el cuento en las manos, entre espejos cargados de basura en el escenario del carnaval' },
      { src: '/assets/noticias/carnaval-2020/si-los-peces-hablaran-carnaval-2020-nos-estamos-ahogando-7857.webp', ancho: 1500, alto: 1000, pie: 'la contaminación no nos deja respirar', alt: 'Una pareja de la Compañía Sandra Santa Cruz baila “Arrecife” con una pelota de fitball' },
      { src: '/assets/noticias/carnaval-2020/si-los-peces-hablaran-carnaval-2020-alumnado-peces-lorena-entera-7835.webp', ancho: 1440, alto: 1080, pie: 'el reloj corre: ¡hay que actuar!', alt: 'Lorena y el alumnado del Centro de Danza Sandra Santa Cruz, con sus peces de colores, en el escenario del carnaval; en la pantalla, una niña lee el cuento junto al mar' },
      { src: '/assets/noticias/carnaval-2020/si-los-peces-hablaran-carnaval-2020-todos-a-una-cerca-img-7874.webp', ancho: 1440, alto: 1080, pie: 'todos a una, por el mar', alt: 'Final de la actuación: la pancarta “¡No a la basura, el mar no se contamina!”, las niñas con sus peces y un bailarín saltando con una pelota azul' },
    ],
  }, {
    titulo: 'tras el telón',
    tras: 'Y se quedó encantada con nuestro cuento.',
    texto: 'Entre bambalinas, todo el elenco con Melani García y Sandra.',
    grande: true,
    fotos: [
      { src: '/assets/noticias/carnaval-2020/si-los-peces-hablaran-carnaval-2020-melani-garcia-img-0092.webp', ancho: 1440, alto: 1080, pie: 'Melani, entre nuestros peces', alt: 'Entre bambalinas, el alumnado del Centro con sus peces de colores, la Compañía Sandra Santa Cruz, Lorena, Sandra Santa Cruz y la cantante Melani García, de falda roja' },
    ],
  }],
};

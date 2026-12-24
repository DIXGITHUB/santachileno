// Contenido editable del sitio. Cambia aquí textos, fotos y listas.
// Donde dice img: '' se muestra un recuadro "Rellenar"; pon la ruta de la foto, ej: 'assets/img/falabella.webp'
window.SANTA = {
  whatsapp: '56990575137',
  correo: 'infosantachileno@gmail.com',
  instagram: 'santachileno',
  // Google Analytics: pega aquí el ID de medición (empieza con G-). Vacío = sin medición.
  analytics: 'G-7CXVCPLRVW',

  // El orden de esta lista es el orden del carrusel (primero los más importantes).
  eventos: [
    // pos (opcional) = qué parte de la foto se ve en la tarjeta, ej: '30% 50%'
    { nombre: 'Banco Falabella', img: 'assets/img/evento-banco-falabella.webp', descripcion: 'Activación navideña con Santa en las oficinas del banco.' },
    { nombre: 'Municipalidad de Providencia', img: 'assets/img/evento-municipalidad-providencia.webp', pos: '25% 50%', descripcion: 'Santa en el escenario del encendido del árbol comunal.' },
    { nombre: 'Expresidente Gabriel Boric', img: 'assets/img/evento-expresidente-gabriel-boric.webp', descripcion: 'Encuentro navideño con el entonces Presidente de Chile.' },
    { nombre: 'CHV', img: 'assets/img/video-chv-noticias.webp', pos: '35% 50%', descripcion: 'Nota de CHV Noticias sobre los Viejitos Pascueros chilenos.' },
    { nombre: 'TVN', img: 'assets/img/evento-tvn.webp', pos: '0% 50%', descripcion: 'Visita al canal junto a la Señora Claus, en vivo en pantalla.' },
    { nombre: 'Coca-Cola', img: 'assets/img/evento-coca-cola.webp', descripcion: 'Casa de Santa junto a la Señora Claus y sus duendes.' },
    { nombre: 'ToyCon', img: 'assets/img/evento-toycon.webp', pos: '62% 50%', descripcion: 'Recorrido entre los stands de la convención con un duende.' },
    { nombre: 'Premier Bolsa Mágica', img: 'assets/img/evento-premier-bolsa-magica.webp', pos: '80% 50%', descripcion: 'Santa en el estreno de la película navideña de Amazon Prime.' },
    { nombre: 'Comic Con', img: 'assets/img/evento-comic-con-chile.webp', descripcion: 'Santa sobre el escenario de Comic Con Chile 2024.' },
    { nombre: 'AFP Modelo', img: 'assets/img/evento-afp-modelo.webp', pos: '30% 50%', descripcion: 'Santa y la Señora Claus en la celebración navideña de la AFP.' },
    { nombre: 'Minera El Abra', img: 'assets/img/evento-minera-el-abra.webp', pos: '50% 35%', descripcion: 'Santa veraniego y su duende en la fiesta navideña «Entre Olas», en Calama.' },
    { nombre: 'Minera Centinela', img: 'assets/img/evento-minera-centinela.webp', pos: '60% 50%', descripcion: 'Santa con el elenco de «Magic Island» en La Serena.' },
    { nombre: 'Ducasse', img: 'assets/img/evento-ducasse.webp', pos: '50% 40%', descripcion: 'Fiesta de Navidad de la empresa junto a su equipo. Fotos con Santa, el Grinch y una duende.' },
  ],

  // Otros servicios (extras para agregar a la cotización). img vacío = recuadro "Rellenar".
  otros: [
    { nombre: 'Señora Claus', img: 'assets/img/senora-claus-y-santa-chileno.webp', descripcion: 'Acompaña a Santa en saludos, fotos y entrega de regalos.' },
  ],

  vestuarios: [
    { img: 'assets/img/viejito-pascuero-santiago-clasico.webp?v=2', nombre: 'Santa Clásico', alt: 'Viejito Pascuero con traje rojo clásico' },
    { img: 'assets/img/viejito-pascuero-santiago-capa-roja.webp', nombre: 'Santa Capa Roja', alt: 'Santa Claus con capa roja larga' },
    { img: 'assets/img/viejito-pascuero-santiago-campana.webp', nombre: 'Santa Chaleco Rojo', alt: 'Santa Claus con chaleco rojo tocando la campana' },
    { img: 'assets/img/viejito-pascuero-santiago-capa-chaleco-verde.webp', nombre: 'Santa Capa y Chaleco Verde', alt: 'Viejito Pascuero con capa roja y chaleco verde' },
    { img: 'assets/img/viejito-pascuero-santiago-chaleco-verde.webp', nombre: 'Santa Chaleco Verde', alt: 'Santa Claus con chaleco verde y camisa navideña' },
    { img: 'assets/img/viejito-pascuero-santiago-verano.webp', nombre: 'Santa Veraniego Rojo', alt: 'Santa Claus con traje de verano rojo' },
    { img: 'assets/img/viejito-pascuero-santiago-cartas.webp', nombre: 'Santa Veraniego Verde', alt: 'Viejito Pascuero con traje de verano verde leyendo cartas' },
  ],

  // Videos, por grupo. descripcion = texto para Google (no se muestra en la tarjeta).
  // Cada grupo aparece con su título bajo el video principal.
  videos: [
    { titulo: 'Como nos viste en…', items: [
      { titulo: 'TVN', descripcion: 'Santa Chileno y la Señora Claus de visita en TVN, en vivo en pantalla.', video: 'assets/video/santa-chileno-tvn.mp4', img: 'assets/img/video-tvn.webp' },
      { titulo: 'CHV Noticias', descripcion: 'Nota de CHV Noticias sobre los Viejitos Pascueros chilenos, con Santa Chileno.', video: 'assets/video/santa-chileno-chv-noticias.mp4', img: 'assets/img/video-chv-noticias.webp' },
      { titulo: 'Instagram', descripcion: 'Santa Chileno y Spiderman preguntan qué te gustaría de regalo esta Navidad.', video: 'assets/video/santa-chileno-instagram.mp4', img: 'assets/img/video-instagram.webp' },
    ] },
    { titulo: 'Colaboraciones', items: [
      { titulo: 'Colaboración: Magia navideña con Santa', descripcion: 'Santa Chileno participa en un acto de magia navideña.', video: 'assets/video/colaboracion-magia.mp4', img: 'assets/img/video-colaboracion-magia.webp' },
      { titulo: 'Colaboración: Saludo navideño junto a los Vengadores', descripcion: 'Saludo de Navidad de Santa Chileno junto a personajes de los Vengadores.', video: 'assets/video/colaboracion-vengadores.mp4', img: 'assets/img/video-colaboracion-vengadores.webp' },
      { titulo: 'Colaboración: Recorrido por el centro de Santiago', descripcion: 'Santa Chileno recorre el centro de Santiago saludando a la gente.', video: 'assets/video/colaboracion-centro.mp4', img: 'assets/img/video-colaboracion-centro.webp' },
      { titulo: 'Colaboración: Participación en ToyCon', descripcion: 'Santa Chileno en la convención ToyCon, entre stands y coleccionistas.', video: 'assets/video/colaboracion-toycon.mp4', img: 'assets/img/video-colaboracion-toycon.webp' },
      { titulo: 'Colaboración: Santa en Radio Activa', descripcion: 'Entrevista de Radio Activa 92.5 a Santa Chileno.', video: 'assets/video/colaboracion-radio-activa.mp4?v=3', img: 'assets/img/video-colaboracion-radio-activa.webp' },
      { titulo: 'Colaboración: Invitado en Once Stream', descripcion: 'Santa Chileno como invitado en el programa Once Stream.', video: 'assets/video/colaboracion-once-stream.mp4', img: 'assets/img/video-colaboracion-once-stream.webp' },
    ] },
    { titulo: 'Cortometrajes y Publicidades', items: [
      { titulo: 'Cortometraje: Mandaloriano, Grogu y la Navidad', descripcion: 'Cortometraje navideño con Santa Chileno, el Mandaloriano y Grogu.', video: 'assets/video/cortometraje.mp4', img: 'assets/img/video-cortometraje.webp' },
      { titulo: 'Cortometraje con el Dr. Hernán Choque', descripcion: 'Cortometraje de Navidad: un dentista encuentra una carta de su pasado. Con Santa Chileno.', video: 'assets/video/cortometraje-dr-hernan-choque.mp4', img: 'assets/img/video-cortometraje-dr-hernan-choque.webp' },
      { titulo: 'Publicidad NowasCantina', descripcion: 'Publicidad navideña de NowasCantina con Santa Chileno.', video: 'assets/video/publicidad.mp4', img: 'assets/img/video-publicidad.webp' },
      { titulo: 'Publicidad Banco Falabella con Santa Chileno', descripcion: 'Publicidad navideña de Banco Falabella con Santa Chileno.', video: 'assets/video/publicidad-banco-falabella.mp4', img: 'assets/img/video-publicidad-banco-falabella.webp' },
      { titulo: 'Publicidad Nice One · ASUS', descripcion: 'Publicidad navideña de Nice One y ASUS con Santa Chileno.', video: 'assets/video/publicidad-nice-one-asus.mp4', img: 'assets/img/video-publicidad-nice-one-asus.webp' },
      { titulo: 'Publicidad Incantum', descripcion: 'Publicidad navideña de Incantum con Santa Chileno.', video: 'assets/video/publicidad-incantum.mp4', img: 'assets/img/video-publicidad-incantum.webp' },
    ] },
  ],

  // Galería. alt = descripción corta de la foto.
  galeria: [
    { img: 'assets/img/galeria-santa-en-avion.webp', alt: 'Santa Chileno a bordo de un avión acrobático' },
    { img: 'assets/img/galeria-santa-con-vengadores.webp', alt: 'Santa Chileno junto a personajes de los Vengadores' },
    { img: 'assets/img/galeria-santa-verano-mascota.webp', alt: 'Santa Chileno con traje de verano junto a una mascota' },
    { img: 'assets/img/galeria-banco-falabella-oficina.webp', alt: 'Santa Chileno en una oficina de Banco Falabella' },
    { img: 'assets/img/galeria-el-mercurio.webp', alt: 'Santa Chileno en la portada de El Mercurio' },
    { img: 'assets/img/galeria-santa-y-spiderman.webp', pos: '50% 78%', alt: 'Santa Chileno junto a Spiderman en Baquedano' },
    { img: 'assets/img/galeria-show-al-aire-libre.webp', alt: 'Show navideño al aire libre con duendes' },
    { img: 'assets/img/galeria-san-nicolas.webp', alt: 'Santa Chileno caracterizado como San Nicolás' },
    { img: 'assets/img/galeria-santa-y-duende.webp', alt: 'Santa Chileno junto a un duende' },
    { img: 'assets/img/galeria-santa-y-personaje-amarillo.webp', alt: 'Santa Chileno con chaleco rojo junto a un personaje caracterizado' },
  ],
};

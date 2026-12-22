// Contenido editable del sitio. Cambia aquí textos, fotos y listas.
// Donde dice img: '' se muestra un recuadro "Rellenar"; pon la ruta de la foto, ej: 'assets/img/falabella.webp'
window.SANTA = {
  whatsapp: '56990575137',
  correo: 'infosantachileno@gmail.com',
  instagram: 'santachileno',

  // El orden de esta lista es el orden del carrusel (primero los más importantes).
  eventos: [
    // pos (opcional) = qué parte de la foto se ve en la tarjeta, ej: '30% 50%'
    { nombre: 'Banco Falabella', img: 'assets/img/evento-banco-falabella.webp', descripcion: 'Activación navideña en las oficinas del banco.' },
    { nombre: 'Municipalidad de Providencia', img: 'assets/img/evento-municipalidad-providencia.webp', pos: '25% 50%', descripcion: 'Encendido del árbol de Navidad de la comuna.' },
    { nombre: 'Expresidente Gabriel Boric', img: 'assets/img/evento-expresidente-gabriel-boric.webp', descripcion: 'Encuentro navideño con el entonces Presidente de la República.' },
    { nombre: 'CHV', img: 'assets/img/video-chv-noticias.webp', pos: '35% 50%', descripcion: 'Nota en CHV Noticias sobre los Viejitos Pascueros chilenos.' },
    { nombre: 'Canela', img: '', descripcion: '' },
    { nombre: 'Coca-Cola', img: 'assets/img/evento-coca-cola.webp', descripcion: 'Casa de Santa junto a la Señora Claus y los duendes.' },
    { nombre: 'Amazon', img: '', descripcion: '' },
    { nombre: 'ToyCon', img: 'assets/img/evento-toycon.webp', pos: '62% 50%', descripcion: 'Recorrido por la convención junto a un duende.' },
    { nombre: 'Premier Bolsa Mágica', img: 'assets/img/evento-premier-bolsa-magica.webp', pos: '80% 50%', descripcion: 'Estreno de la película navideña de Amazon Prime.' },
    { nombre: 'Comic Con', img: 'assets/img/evento-comic-con-chile.webp', descripcion: 'Sobre el escenario de Comic Con Chile 2024.' },
    { nombre: 'AFP Modelo', img: 'assets/img/evento-afp-modelo.webp', pos: '30% 50%', descripcion: 'Santa y la Señora Claus en la celebración navideña.' },
  ],

  // Otros servicios (extras para agregar a la cotización). img vacío = recuadro "Rellenar".
  otros: [
    { nombre: 'Señora Claus', img: 'assets/img/senora-claus-y-santa-chileno.webp', descripcion: '' },
    { nombre: 'Duendes', img: '', descripcion: '' },
    { nombre: 'El Grinch', img: '', descripcion: '' },
  ],

  vestuarios: [
    { img: 'assets/img/viejito-pascuero-santiago-clasico.webp', nombre: 'Rellenar nombre', alt: 'Viejito Pascuero con traje rojo clásico' },
    { img: 'assets/img/viejito-pascuero-santiago-capa-roja.webp', nombre: 'Rellenar nombre', alt: 'Santa Claus con capa roja larga' },
    { img: 'assets/img/viejito-pascuero-santiago-capa-verde.webp', nombre: 'Rellenar nombre', alt: 'Viejito Pascuero con capa roja y chaleco verde' },
    { img: 'assets/img/viejito-pascuero-santiago-campana.webp', nombre: 'Rellenar nombre', alt: 'Santa Claus con chaleco rojo tocando la campana' },
    { img: 'assets/img/viejito-pascuero-santiago-chaleco-verde.webp', nombre: 'Rellenar nombre', alt: 'Viejito Pascuero con chaleco verde' },
    { img: 'assets/img/viejito-pascuero-santiago-verano.webp', nombre: 'Rellenar nombre', alt: 'Santa Claus con traje de verano' },
    { img: 'assets/img/viejito-pascuero-santiago-cartas.webp', nombre: 'Rellenar nombre', alt: 'Viejito Pascuero leyendo cartas de niños' },
  ],

  // Videos de "Como nos viste en…". video vacío = recuadro "Rellenar".
  prensa: [
    { titulo: 'TVN', video: 'assets/video/santa-chileno-tvn.mp4', img: 'assets/img/video-tvn.webp' },
    { titulo: 'CHV Noticias', video: 'assets/video/santa-chileno-chv-noticias.mp4', img: 'assets/img/video-chv-noticias.webp' },
    { titulo: 'Instagram', video: 'assets/video/santa-chileno-instagram.mp4', img: 'assets/img/video-instagram.webp' },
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
  ],
};

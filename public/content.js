// Contenido editable del sitio. Cambia aquí textos, fotos y listas.
// Donde dice img: '' se muestra un recuadro "Rellenar"; pon la ruta de la foto, ej: 'assets/img/falabella.webp'
window.SANTA = {
  whatsapp: '56990575137',
  telefono: '+56 9 9057 5137',
  correo: 'infosantachileno@gmail.com',
  instagram: 'santachileno',

  // El orden de esta lista es el orden del carrusel (primero los más importantes).
  eventos: [
    { nombre: 'Banco Falabella', img: '', descripcion: '' },
    { nombre: 'Municipalidad de Providencia', img: '', descripcion: '' },
    { nombre: 'Encuentro con el Presidente', img: '', descripcion: '' },
    { nombre: 'CHV', img: '', descripcion: '' },
    { nombre: 'Canela', img: '', descripcion: '' },
    { nombre: 'Coca-Cola', img: '', descripcion: '' },
    { nombre: 'Amazon', img: '', descripcion: '' },
    { nombre: 'ToyCon', img: '', descripcion: '' },
  ],

  servicios: [
    { icono: 'briefcase', titulo: 'Eventos corporativos', texto: 'Una aparición especial para celebraciones de equipos, clientes y familias.' },
    { icono: 'megaphone', titulo: 'Activaciones de marca', texto: 'Presencia escénica para campañas, lanzamientos y experiencias promocionales.' },
    { icono: 'bag', titulo: 'Centros comerciales y espacios públicos', texto: 'Interacción con visitantes y participación en jornadas navideñas.' },
    { icono: 'tree', titulo: 'Encendido de árboles', texto: 'Aparición de Santa para acompañar uno de los momentos más esperados de la temporada.' },
    { icono: 'school', titulo: 'Colegios y municipalidades', texto: 'Participación en actividades comunitarias y celebraciones institucionales.' },
    { icono: 'home', titulo: 'Visitas a domicilio', texto: 'Un encuentro especial en un ambiente familiar, coordinado previamente.' },
    { icono: 'camera', titulo: 'Sesiones fotográficas', texto: 'Poses y fotografías con público, según el formato acordado.' },
    { icono: 'star', titulo: 'Apariciones y shows en vivo', texto: 'Intervenciones escénicas adaptadas al programa y a las necesidades del evento.' },
  ],

  // Elenco / extras para armar el pack. img vacío = recuadro "Rellenar".
  elenco: [
    { nombre: 'Señora Claus', img: '', descripcion: '' },
    { nombre: 'Duendes', img: '', descripcion: '' },
    { nombre: 'El Grinch', img: '', descripcion: '' },
  ],

  vestuarios: [
    { img: 'assets/img/santa-clasico.webp', nombre: 'Rellenar nombre' },
    { img: 'assets/img/santa-capa-roja.webp', nombre: 'Rellenar nombre' },
    { img: 'assets/img/santa-capa-verde.webp', nombre: 'Rellenar nombre' },
    { img: 'assets/img/santa-campana.webp', nombre: 'Rellenar nombre' },
    { img: 'assets/img/santa-chaleco-verde.webp', nombre: 'Rellenar nombre' },
    { img: 'assets/img/santa-verano.webp', nombre: 'Rellenar nombre' },
    { img: 'assets/img/santa-cartas.webp', nombre: 'Rellenar nombre' },
  ],

  // Videos de TV / prensa. url vacío = recuadro "Rellenar".
  prensa: [
    { titulo: 'Rellenar', url: '', img: '' },
    { titulo: 'Rellenar', url: '', img: '' },
    { titulo: 'Rellenar', url: '', img: '' },
  ],

  // Galería de eventos. categoria: 'tv' | 'empresas' | 'municipalidades'
  galeria: [
    { img: '', categoria: 'tv' }, { img: '', categoria: 'empresas' }, { img: '', categoria: 'municipalidades' },
    { img: '', categoria: 'empresas' }, { img: '', categoria: 'tv' }, { img: '', categoria: 'municipalidades' },
    { img: '', categoria: 'empresas' }, { img: '', categoria: 'tv' },
  ],

  requerimientos: [
    { titulo: 'Camarín privado y espacioso', texto: 'Espacio privado, amplio y de fácil acceso, destinado exclusivamente al personaje para cambios de vestuario y para evitar que el público lo vea antes de su aparición.' },
    { titulo: 'Estacionamiento', texto: 'La producción deberá habilitar un estacionamiento para el vehículo, lo más próximo posible al lugar del evento.' },
    { titulo: 'Micrófono inalámbrico', texto: 'Si la actividad incluye interacción verbal con el público, deberá disponerse de un micrófono inalámbrico.' },
    { titulo: 'Interacción segura', texto: 'Santa no tendrá contacto físico directo con niños, bebés ni mascotas. No se sentarán en sus piernas ni serán tomados en brazos. Sí podrá saludar de mano y posar junto al público para fotografías.' },
    { titulo: 'Alcance de la participación', texto: 'Incluye sesiones fotográficas. No incluye recepción de saludos individuales tipo meet-and-greet ni grabaciones en video, salvo acuerdo previo expreso.' },
    { titulo: 'Asistente permanente', texto: 'Santa deberá estar acompañado en todo momento por un asistente, contratado y provisto por la producción.' },
    { titulo: 'Llegadas especiales', texto: 'Llegadas en helicóptero, vehículo o caballo requieren coordinación previa y medidas de seguridad acordadas entre cliente y producción.' },
    { titulo: 'Escenografía', texto: 'No se incluye provisión ni montaje de escenografía.' },
    { titulo: 'Vestuario', texto: 'Se utilizará vestuario profesional de alta calidad, confeccionado a medida. Según la propuesta acordada, podrá incluir saco para regalos y campana de bronce.' },
    { titulo: 'Eventos fuera de Santiago', texto: 'Requieren coordinación previa de pasajes, traslados y estadía.' },
  ],
};

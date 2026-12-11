// Sources: Instagram @incisamotorsrd, incisamotors.com (WhatsApp lines) and Google Maps "INCISA MOTORS BONAO".
export const BUSINESS = {
  name: 'INCISA Motors',
  phoneDisplay: '809-296-4904',
  phoneE164: '+18092964904',
  whatsapp: '18296386195', // Ventas y cotizaciones
  whatsappDisplay: '829-638-6195',
  instagram: 'https://www.instagram.com/incisamotorsrd/',
  instagramHandle: '@incisamotorsrd',
  address: 'Calle Gral. Cabral',
  city: 'Bonao, Monseñor Nouel',
  maps: 'https://www.google.com/maps/place/INCISA+MOTORS+BONAO/@18.9436277,-70.4111438,17z/data=!3m1!4b1!4m6!3m5!1s0x8eafdf3df1a8d8fb:0xefd5dc60819867b8!8m2!3d18.9436277!4d-70.4111438!16s%2Fg%2F11f61fz51y',
  mapsEmbed: 'https://maps.google.com/maps?q=18.9436277,-70.4111438&z=17&output=embed',
  timezone: 'America/Santo_Domingo',
  // [day 0=Sunday..6], each entry is a list of [openMinutes, closeMinutes]
  hours: {
    0: [],
    1: [[480, 1080]],
    2: [[480, 1080]],
    3: [[480, 1080]],
    4: [[480, 1080]],
    5: [[480, 1080]],
    6: [[480, 1080]],
  },
};

// Department lines published on incisamotors.com
export const LINES = [
  { area: 'Ventas y cotizaciones', phone: '18296386195', display: '829-638-6195' },
  { area: 'Préstamos', phone: '18296386157', display: '829-638-6157' },
  { area: 'Placa y matrícula', phone: '18296386132', display: '829-638-6132' },
  { area: 'Sugerencias y reclamos', phone: '18296386179', display: '829-638-6179' },
];

export const waLink = (text = '¡Hola INCISA Motors! Quiero información.', phone = BUSINESS.whatsapp) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;

// tipo: pasola | moto | offroad | carro | utilitario
// badge: short label on the photo; fotos: names from image-manifest.json (real INCISA photography), keyed by color
// inicial: down payment published by INCISA (only when they posted it); everything else is quoted by WhatsApp
export const CATALOG = [
  { marca: 'Kymco', nombre: 'Agility RS', tipo: 'pasola', badge: 'Nuevo modelo', colores: ['Blanco', 'Rojo', 'Gris'], fotos: { Blanco: 'kymco-rs-blanca', Rojo: 'kymco-rs-roja', Gris: 'kymco-rs-gris' }, destacado: true },
  { marca: 'Yamaha', nombre: 'BJ', tipo: 'pasola', badge: 'Japonesa', colores: ['Rojo', 'Naranja', 'Blanco'] },
  { marca: 'SYM', nombre: 'GR 150cc', tipo: 'pasola', badge: 'Nueva', colores: [] },
  { marca: 'Honda', nombre: 'ADV', tipo: 'pasola', badge: 'Nueva', colores: [], nota: 'Varias cilindradas y colores' },
  { marca: 'Honda', nombre: 'X-ADV 750', tipo: 'pasola', badge: 'Nueva', colores: [] },
  { marca: 'Bajaj', nombre: 'Boxer', tipo: 'moto', badge: 'Nueva', colores: [] },
  { marca: 'Bajaj', nombre: 'Platina 100cc', tipo: 'moto', badge: 'Nueva', colores: [] },
  { marca: 'Bajaj', nombre: 'Platina 125cc', tipo: 'moto', badge: 'Nueva', colores: [] },
  { marca: 'Honda', nombre: 'XLR Pro-Link', tipo: 'moto', badge: 'Disponible', colores: [] },
  { marca: 'Loncin', nombre: 'Varios modelos', tipo: 'moto', badge: 'Nueva', colores: [] },
  { marca: 'KTM', nombre: '690 SMC R', tipo: 'offroad', badge: 'Supermoto', colores: ['Naranja'], fotos: { Naranja: 'ktm-690' }, destacado: true },
  { marca: 'KTM', nombre: '450', tipo: 'offroad', badge: 'Motocross', colores: ['Naranja'] },
  { marca: 'Yamaha', nombre: 'YZ450F', tipo: 'offroad', badge: 'Motocross', colores: ['Azul'] },
  { marca: 'Honda', nombre: 'CRF 250R 2026', tipo: 'offroad', badge: '2026', colores: ['Rojo'] },
  { marca: 'Honda', nombre: 'CRF 125F 2026', tipo: 'offroad', badge: '2026', colores: ['Rojo'] },
  { marca: 'Kayo', nombre: 'TT 125cc', tipo: 'offroad', badge: 'Motocross', colores: ['Blanco con Naranja'], fotos: { 'Blanco con Naranja': 'kayo-tt125' } },
  { marca: 'Tucán', nombre: 'Cuatrimoto', tipo: 'offroad', badge: 'Cuatrimoto', colores: ['Negro'], fotos: { Negro: 'cuatrimoto-familia' } },
  { marca: 'Toyota', nombre: 'Passo 2020', tipo: 'carro', badge: '2020', inicial: 99000, colores: ['Blanco'], fotos: { Blanco: 'toyota-passo' }, destacado: true },
  { marca: 'Mazda', nombre: 'Demio 2020', tipo: 'carro', badge: '2020', colores: ['Gris'], fotos: { Gris: 'mazda-demio' } },
  { marca: 'Suzuki', nombre: 'Swift', tipo: 'carro', badge: 'Disponible', colores: [] },
  { marca: 'Daihatsu', nombre: 'Hijet', tipo: 'utilitario', badge: 'Utilitario', colores: ['Gris'], fotos: { Gris: 'daihatsu-hijet' } },
  { marca: 'Nissan', nombre: 'NV200', tipo: 'utilitario', badge: 'Utilitario', colores: ['Blanco'] },
];

// swatch colors for the color names used in the catalog
export const SWATCH = {
  Azul: '#1f5fd1', Gris: '#8d9096', Blanco: '#f4f4f2', Negro: '#151515', Rojo: '#e61b1f',
  Verde: '#2f7d4f', Naranja: '#f07a1a', Amarillo: '#f2c230',
};

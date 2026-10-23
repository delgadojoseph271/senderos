import type { Zone, Category, Guide, RouteItem, ZoneWeather } from '../types';

export const INITIAL_ZONES: Zone[] = [
  { id: 1, name: 'Boquete', slug: 'boquete', description: 'Valle de la Eterna Primavera, café geisha y senderismo nuboso.', lat: 8.7800, lng: -82.4414 },
  { id: 2, name: 'Volcán', slug: 'volcan', description: 'Faldas del Volcán Barú, clima fresco y agricultura de montaña.', lat: 8.7725, lng: -82.6372 },
  { id: 3, name: 'Gualaca', slug: 'gualaca', description: 'Cangilones, pozas cristalinas y aventura en ríos y cañones.', lat: 8.5303, lng: -82.2961 },
  { id: 4, name: 'Tierras Altas', slug: 'tierras-altas', description: 'Cerro Punta, Guadalupe y paisajes agrícolas a más de 2000 msnm.', lat: 8.8500, lng: -82.5700 },
  { id: 5, name: 'Boca Chica', slug: 'boca-chica', description: 'Golfo de Chiriquí, islas paradisíacas y avistamiento de ballenas.', lat: 8.2167, lng: -82.2167 },
  { id: 6, name: 'David', slug: 'david', description: 'Capital de la provincia, centro comercial y punto de conexión.', lat: 8.4274, lng: -82.4308 },
  { id: 7, name: 'Puerto Armuelles', slug: 'puerto-armuelles', description: 'Costa pacífica occidental, olas de surf y ambiente pesquero.', lat: 8.2833, lng: -82.8667 },
  { id: 8, name: 'Caldera', slug: 'caldera', description: 'Pozas de aguas termales volcánicas y senderismo rural.', lat: 8.6500, lng: -82.3833 },
];

export const INITIAL_CATEGORIES: Category[] = [
  { id: 1, name: 'Senderismo', slug: 'senderismo', description: 'Caminatas por bosques, valles y senderos ecológicos.', icon: 'Footprints' },
  { id: 2, name: 'Montaña & Volcán', slug: 'montana', description: 'Ascensos a cumbres y desafíos de alta montaña.', icon: 'Mountain' },
  { id: 3, name: 'Cascadas & Ríos', slug: 'cascadas', description: 'Saltos de agua, cañones y pozas naturales.', icon: 'Waves' },
  { id: 4, name: 'Rutas de Café', slug: 'cafe', description: 'Fincas de café Geisha, degustaciones y agroturismo.', icon: 'Coffee' },
  { id: 5, name: 'Playas & Islas', slug: 'playas', description: 'Parque Nacional Marino Golfo de Chiriquí y manglares.', icon: 'Palmtree' },
];

export const INITIAL_GUIDES: Guide[] = [
  {
    id: 1,
    name: 'Carlos Miranda',
    phone: '+507 6712-4589',
    whatsapp_url: 'https://wa.me/50767124589?text=Hola%20Carlos,%20vi%20tu%20perfil%20en%20Chiriquí%20Explora%20y%20deseo%20información%20de%20rutas',
    bio: 'Guía certificado por ATP con más de 12 años guiando ascensos nocturnos al Volcán Barú y rescate en montaña.',
    languages: ['Español', 'Inglés'],
    rating: 4.9,
    photo_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    is_certified: true,
  },
  {
    id: 2,
    name: 'Elena Santamaría',
    phone: '+507 6890-2341',
    whatsapp_url: 'https://wa.me/50768902341?text=Hola%20Elena,%20quisiera%20reservar%20una%20caminata%20en%20Boquete',
    bio: 'Bióloga y ornitóloga nativa de Boquete. Especialista en avistamiento del Quetzal Resplandeciente y flora endémica.',
    languages: ['Español', 'Inglés', 'Francés'],
    rating: 5.0,
    photo_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80',
    is_certified: true,
  },
  {
    id: 3,
    name: 'Marlon Atencio',
    phone: '+507 6533-8912',
    whatsapp_url: 'https://wa.me/50765338912?text=Hola%20Marlon,%20me%20interesa%20la%20excursión%20en%20Gualaca',
    bio: 'Experto en cañonismo, rapel en cascadas y kayak en aguas bravas. Primeros auxilios WFR certificados.',
    languages: ['Español'],
    rating: 4.8,
    photo_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80',
    is_certified: true,
  },
  {
    id: 4,
    name: 'Yarelis Pittí',
    phone: '+507 6920-7744',
    whatsapp_url: 'https://wa.me/50769207744?text=Hola%20Yarelis,%20quisiera%20hacer%20el%20Coffee%20Tour%20en%20Boquete',
    bio: 'Catadora Q-Grader y guía agroecológica de café de especialidad. Recorridos por fincas históricas.',
    languages: ['Español', 'Inglés'],
    rating: 4.95,
    photo_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&auto=format&fit=crop&q=80',
    is_certified: true,
  },
];

export const INITIAL_ROUTES: RouteItem[] = [
  {
    id: 1,
    zone_id: 1,
    category_id: 1,
    name: 'Sendero Los Quetzales',
    slug: 'sendero-los-quetzales',
    description: 'Uno de los senderos más emblemáticos de Panamá e icono del Parque Nacional Volcán Barú. Atraviesa densos bosques nubosos entre Boquete y Cerro Punta con árboles centenarios cubiertos de musgo, orquídeas y el hábitat del quetzal.',
    difficulty: 'moderado',
    duration_minutes: 480,
    distance_km: 14.5,
    elevation_gain_m: 850,
    start_lat: 8.7800,
    start_lng: -82.4500,
    cover_image: 'https://images.unsplash.com/photo-1511497584788-87676104235f?w=900&auto=format&fit=crop&q=80',
    tips: [
      'Iniciar temprano (6:00 AM) para aprovechar luz natural',
      'Llevar impermeable ligero (el clima de montaña cambia en minutos)',
      'Llevar al menos 2 litros de agua y snacks energéticos',
      'Calzado con buen agarre antideslizante',
      'Ir acompañado de un guía acreditado'
    ],
    is_active: true,
    zone: INITIAL_ZONES[0],
    category: INITIAL_CATEGORIES[0],
    guides: [INITIAL_GUIDES[1], INITIAL_GUIDES[0]],
    images: [
      { id: 101, image_url: 'https://images.unsplash.com/photo-1511497584788-87676104235f?w=900&auto=format&fit=crop&q=80', caption: 'Bosque nuboso primario', order: 1 },
      { id: 102, image_url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=900&auto=format&fit=crop&q=80', caption: 'Tramo central del sendero', order: 2 },
    ]
  },
  {
    id: 2,
    zone_id: 2,
    category_id: 2,
    name: 'Ascenso Cumbre Volcán Barú',
    slug: 'ascenso-al-volcan-baru',
    description: 'La aventura definitiva hacia el punto más elevado de la República de Panamá a 3,474 msnm. En la cima, en mañanas despejadas, se admira la vista simultánea del Océano Pacífico y el Mar Caribe.',
    difficulty: 'difícil',
    duration_minutes: 720,
    distance_km: 22.0,
    elevation_gain_m: 1800,
    start_lat: 8.8075,
    start_lng: -82.5428,
    cover_image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&auto=format&fit=crop&q=80',
    tips: [
      'Ascenso nocturno clásico (inicia a las 11:30 PM)',
      'Ropa térmica por capas (temperaturas bajo cero en la cima)',
      'Linterna frontal de alta potencia y baterías de repuesto',
      'Registro previo obligatorio con guardaparques MiAmbiente',
      'Guía con equipo de auxilio indispensable'
    ],
    is_active: true,
    zone: INITIAL_ZONES[1],
    category: INITIAL_CATEGORIES[1],
    guides: [INITIAL_GUIDES[0]],
    images: [
      { id: 201, image_url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=900&auto=format&fit=crop&q=80', caption: 'Amanecer en la cruz de la cumbre', order: 1 },
      { id: 202, image_url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=900&auto=format&fit=crop&q=80', caption: 'Mar de nubes sobre Chiriquí', order: 2 },
    ]
  },
  {
    id: 3,
    zone_id: 3,
    category_id: 3,
    name: 'Cangilones de Gualaca',
    slug: 'cangilones-de-gualaca',
    description: 'Cañón natural tallado por las corrientes del río Estí durante miles de años. Ofrece paredes de roca caliza ideales para clavados seguros y pozas profundas de agua esmeralda.',
    difficulty: 'fácil',
    duration_minutes: 120,
    distance_km: 2.5,
    elevation_gain_m: 45,
    start_lat: 8.5320,
    start_lng: -82.2980,
    cover_image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&auto=format&fit=crop&q=80',
    tips: [
      'Llevar calzado para agua (aqua shoes) para no resbalar en las rocas',
      'No saltar sin verificar la profundidad previa con locales',
      'Visitar en época seca o mañanas para encontrar agua más transparente',
      'Recoger toda la basura generada'
    ],
    is_active: true,
    zone: INITIAL_ZONES[2],
    category: INITIAL_CATEGORIES[2],
    guides: [INITIAL_GUIDES[2]],
    images: [
      { id: 301, image_url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&auto=format&fit=crop&q=80', caption: 'Cañón de roca volcánica', order: 1 }
    ]
  },
  {
    id: 4,
    zone_id: 1,
    category_id: 1,
    name: 'Sendero Pipeline (El Oleoducto)',
    slug: 'sendero-pipeline',
    description: 'Caminata accesible a lo largo del valle del río Caldera. Cruza puentes rústicos de madera rodeados de helechos gigantes y culmina en una hermosa cascada escondida y un árbol milenario de más de mil años.',
    difficulty: 'fácil',
    duration_minutes: 150,
    distance_km: 4.8,
    elevation_gain_m: 210,
    start_lat: 8.8150,
    start_lng: -82.4630,
    cover_image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=900&auto=format&fit=crop&q=80',
    tips: [
      'Excelente para familias y observadores de aves',
      'Se cruza un pequeño cobro comunal de mantenimiento',
      'Llevar cámara y binoculares',
      'Apto para todas las edades'
    ],
    is_active: true,
    zone: INITIAL_ZONES[0],
    category: INITIAL_CATEGORIES[0],
    guides: [INITIAL_GUIDES[1]],
    images: [
      { id: 401, image_url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=900&auto=format&fit=crop&q=80', caption: 'Puente colgante de madera', order: 1 }
    ]
  },
  {
    id: 5,
    zone_id: 8,
    category_id: 3,
    name: 'Pozas Termales de Caldera',
    slug: 'pozas-termales-caldera',
    description: 'Manantiales de aguas termales naturales con propiedades minerales y temperaturas de hasta 42°C, alimentadas por la actividad geotérmica remota del Barú.',
    difficulty: 'fácil',
    duration_minutes: 90,
    distance_km: 1.8,
    elevation_gain_m: 60,
    start_lat: 8.6480,
    start_lng: -82.3850,
    cover_image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900&auto=format&fit=crop&q=80',
    tips: [
      'Ideal para relajación muscular tras un día de senderismo',
      'Llevar traje de baño y toalla',
      'No sumergir dispositivos electrónicos en el agua caliente'
    ],
    is_active: true,
    zone: INITIAL_ZONES[7],
    category: INITIAL_CATEGORIES[2],
    guides: [INITIAL_GUIDES[2]],
    images: []
  },
  {
    id: 6,
    zone_id: 1,
    category_id: 4,
    name: 'Ruta del Café Geisha en Finca Alta',
    slug: 'ruta-del-cafe-geisha',
    description: 'Recorrido sensorial por plantaciones de altura donde se cultiva el café más cotizado del planeta. Conoce el proceso de recolección, beneficio y culmina con una cata guiada.',
    difficulty: 'fácil',
    duration_minutes: 180,
    distance_km: 3.2,
    elevation_gain_m: 140,
    start_lat: 8.7950,
    start_lng: -82.4350,
    cover_image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900&auto=format&fit=crop&q=80',
    tips: [
      'Incluye degustación de tuestes y métodos de filtrado',
      'Aprenderás sobre variedades Geisha, Typica y Pacamara',
      'Comprar café directamente a los productores locales'
    ],
    is_active: true,
    zone: INITIAL_ZONES[0],
    category: INITIAL_CATEGORIES[3],
    guides: [INITIAL_GUIDES[3]],
    images: []
  }
];

export const MOCK_WEATHER: Record<string, ZoneWeather> = {
  boquete: {
    zone_slug: 'boquete',
    zone_name: 'Boquete',
    temperature_c: 19,
    condition: 'Bajareque y nubes suaves',
    humidity: 78,
    wind_kmh: 14,
    forecast: 'Clima fresco de montaña con brisa constante.',
  },
  volcan: {
    zone_slug: 'volcan',
    zone_name: 'Volcán',
    temperature_c: 17,
    condition: 'Parcialmente despejado',
    humidity: 72,
    wind_kmh: 18,
    forecast: 'Ideal para caminatas diurnas, frío nocturno.',
  },
  gualaca: {
    zone_slug: 'gualaca',
    zone_name: 'Gualaca',
    temperature_c: 28,
    condition: 'Soleado y cálido',
    humidity: 62,
    wind_kmh: 10,
    forecast: 'Excelente clima para ríos y cañones.',
  },
  'tierras-altas': {
    zone_slug: 'tierras-altas',
    zone_name: 'Tierras Altas',
    temperature_c: 16,
    condition: 'Neblina ligera',
    humidity: 85,
    wind_kmh: 12,
    forecast: 'Llevar abrigo ligero y protección contra llovizna.',
  },
};

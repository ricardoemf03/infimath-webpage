export const academy = {
  name: 'InfiMath',
  tagline: '¡Academia de matemáticas!',
  origin: 'https://infimath-academia.whop.site',
  accountId: 'biz_6vC537B58CDYOi',
  // Productos de prueba confirmados por el propietario; sin compras.
  catalogEnabled: true,
  testCatalog: true,
  previewProductIds: ['prod_JqLKuwaRpZCkb', 'prod_KWgI9ZpVlqi28'] as readonly string[],
  studentUrl: 'https://whop.com/joined/',
  whopUrl: 'https://whop.com/infimath-9945/',
  whatsapp: 'https://wa.me/50244031756',
  instructor: {
    name: 'Ricardo Escobar',
    degree: 'Licenciado en Física Aplicada',
    bio: 'He investigado en física de partículas en el CERN y he desarrollado programas de automatización en radioterapia en el Departamento de Física Médica de la Liga Nacional Contra el Cáncer en Guatemala. Mi pasión es enseñar física y matemáticas: conectar las ideas, explicar el porqué y compartir la curiosidad por entender.',
  },
} as const

export const socials = [
  { name: 'YouTube', handle: 'Clases y explicaciones', href: 'https://www.youtube.com/channel/UCFjNBBIMQoKYoC-QRT7F8fg', icon: 'youtube' },
  { name: 'Instagram', handle: '@infimathh', href: 'https://www.instagram.com/infimathh/', icon: 'instagram' },
  { name: 'Facebook', handle: '@infimathh', href: 'https://www.facebook.com/infimathh', icon: 'facebook' },
  { name: 'X', handle: '@infimathh', href: 'https://twitter.com/infimathh', icon: 'x' },
  { name: 'Telegram', handle: '@infimathh', href: 'https://t.me/infimathh', icon: 'send' },
  { name: 'WhatsApp', handle: '+502 4403 1756', href: academy.whatsapp, icon: 'message' },
] as const

export const faqs = [
  { question: '¿Qué es InfiMath?', answer: 'Una academia virtual dedicada a la enseñanza de las matemáticas y la física, creada por Ricardo Escobar, licenciado en Física Aplicada.' },
  { question: '¿Ya puedo inscribirme en un curso?', answer: 'El catálogo actual es una demostración con dos productos de prueba. Sus precios se consultan en Whop, pero las inscripciones y los pagos están desactivados en este sitio.' },
  { question: '¿Dónde accedo a los cursos que ya compré?', answer: 'Entra en «Mis cursos» y abre tu biblioteca de Whop. Inicia sesión con la misma cuenta que utilizaste al comprar. Allí encontrarás los contenidos a los que tienes acceso.' },
  { question: '¿Cómo se realizarán los pagos?', answer: 'En esta demostración no se realizan pagos. Cuando lancemos cursos reales, las compras se gestionarán a través de Whop y podrás revisar las condiciones antes de inscribirte.' },
  { question: '¿Habrá recursos gratuitos?', answer: 'Sí, está previsto incorporar recursos educativos gratuitos. La biblioteca de recursos todavía no tiene materiales publicados.' },
  { question: '¿Cómo puedo contactar a InfiMath?', answer: 'Puedes escribirnos por WhatsApp al +502 4403 1756 o encontrarnos como @infimathh en nuestras redes sociales.' },
]

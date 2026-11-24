import type { ImageMetadata } from 'astro';
import iaVanguardiaImg from '../assets/images/ia-vanguardia-oficina.jpg';
import monitoreoOpsImg from '../assets/images/monitoreo-operaciones.jpg';
import softwareMayoreoImg from '../assets/images/software-mayoreo-oficina.jpg';

export interface NavItem {
  label: string;
  href: string;
}

export interface ClientCity {
  name: string;
  region: string;
  isHQ?: boolean;
}

export interface SolutionItem {
  title: string;
  category: string;
  description: string;
  icon: 'shopping-bag' | 'activity' | 'package' | 'users' | 'sliders' | 'cpu';
  highlights: string[];
  accent?: 'lime' | 'indigo';
}

export interface MethodologyStep {
  number: string;
  title: string;
  duration: string;
  description: string;
  deliverable: string;
}

export interface ValueBlock {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  badge: string;
  image: ImageMetadata;
  imageAlt: string;
  captionTitle: string;
  captionDetail: string;
  accent?: 'lime' | 'indigo';
}

export interface ImpactMetric {
  value: string;
  label: string;
  detail: string;
}

export interface AboutPillar {
  title: string;
  description: string;
}

export const SITE_CONTACT = {
  email: 'hola@tezia.tech',
  location: 'Teziutlán, Puebla, México',
  coverage: 'Clientes en Puebla, CDMX, Guadalajara, Monterrey y Tijuana',
  schedule: 'Lun – Vie · 9:00 a 19:00 CST',
  responseSla: 'Respuesta directa de nuestro equipo en menos de 24 h hábiles',
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Desarrollos', href: '#desarrollos' },
  { label: 'Mejoras e IA', href: '#beneficios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Cobertura', href: '#cobertura' },
];

export const ABOUT_SECTORS: string[] = [
  'Startups financieras',
  'Sistemas de pagos',
  'Seguros',
  'Plataformas comerciales',
  'Agencias',
  'Comercio local',
];

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    title: 'A la medida real',
    description: 'Escuchamos primero tu operación; el software se adapta a tu empresa, no al revés.',
  },
  {
    title: 'Experiencia senior',
    description: 'Estándares probados en plataformas financieras, de pagos, seguros y comercio.',
  },
  {
    title: 'Tecnología con propósito',
    description: 'Vanguardia e IA implementadas donde realmente generan control y ahorro.',
  },
  {
    title: 'Trato directo',
    description: 'Comunicación transparente, entregas verificables y acompañamiento continuo.',
  },
];

export const CLIENT_CITIES: ClientCity[] = [
  { name: 'Teziutlán, Puebla', region: 'Sede principal', isHQ: true },
  { name: 'Puebla', region: 'Clientes activos' },
  { name: 'CDMX', region: 'Clientes activos' },
  { name: 'Guadalajara', region: 'Clientes activos' },
  { name: 'Monterrey', region: 'Clientes activos' },
  { name: 'Tijuana', region: 'Clientes activos' },
];

export const DEVELOPED_SOLUTIONS: SolutionItem[] = [
  {
    title: 'Aplicación de Venta por Mayoreo',
    category: 'Comercio B2B',
    description:
      'Plataforma diseñada para distribuidoras y mayoristas: listas de precios por cliente, toma de pedidos en oficina o ruta, control de crédito y sincronización de inventarios.',
    icon: 'shopping-bag',
    highlights: ['Precios por volumen', 'Pedidos en ruta', 'Control de crédito'],
    accent: 'lime',
  },
  {
    title: 'Sistemas de Monitoreo Operativo',
    category: 'Control en tiempo real',
    description:
      'Tableros centralizados para supervisar sucursales, líneas de operación, tiempos de entrega, ventas diarias e incidencias con alertas oportunas.',
    icon: 'activity',
    highlights: ['Alertas en vivo', 'Indicadores por sucursal', 'Trazabilidad'],
    accent: 'indigo',
  },
  {
    title: 'Control de Inventarios y Almacenes',
    category: 'Logística interna',
    description:
      'Administra entradas, salidas, traspasos entre bodegas, lotes y puntos de reorden para evitar faltantes de producto o sobreinventario.',
    icon: 'package',
    highlights: ['Multialmacén', 'Kardex exacto', 'Auditorías rápidas'],
    accent: 'lime',
  },
  {
    title: 'Portales para Clientes y Proveedores',
    category: 'Autoservicio B2B',
    description:
      'Espacios web privados donde tus clientes consultan pedidos, estados de cuenta y comprobantes en cualquier momento, reduciendo carga administrativa.',
    icon: 'users',
    highlights: ['Consulta 24/7', 'Estados de cuenta', 'Menos llamadas manuales'],
    accent: 'lime',
  },
  {
    title: 'Aplicaciones según tus Requerimientos',
    category: 'Software 100% a la medida',
    description:
      'Desarrollamos módulos exactos para tus reglas de negocio: cotizadores complejos, comisiones, órdenes de trabajo, compras y aprobaciones internas.',
    icon: 'sliders',
    highlights: ['Reglas propias', 'Sin funciones de sobra', 'Escalable'],
    accent: 'lime',
  },
  {
    title: 'Implementación de IA en Sistemas Nuevos o Existentes',
    category: 'Tecnología de vanguardia',
    description:
      'Potenciamos tus aplicaciones actuales o desarrollos completamente nuevos con Inteligencia Artificial: asistentes internos, análisis predictivo, lectura automática de documentos y automatización inteligente.',
    icon: 'cpu',
    highlights: ['Apps existentes o nuevas', 'Asistentes IA', 'Automatización'],
    accent: 'indigo',
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    number: '01',
    title: 'Levantamiento de Necesidades',
    duration: 'Etapa 1',
    description:
      'Escuchamos a tu equipo, analizamos cómo operan hoy —incluyendo los sistemas que ya utilizas— y detectamos oportunidades de mejora y automatización.',
    deliverable: 'Alcance claro + propuesta funcional',
  },
  {
    number: '02',
    title: 'Diseño de la Aplicación',
    duration: 'Etapa 2',
    description:
      'Definimos pantallas intuitivas, integraciones y flujos de trabajo pensados para las personas que usarán el sistema todos los días.',
    deliverable: 'Prototipo visual + plan de entregas',
  },
  {
    number: '03',
    title: 'Desarrollo e Integración de IA',
    duration: 'Etapa 3',
    description:
      'Construimos tu aplicación con tecnologías de vanguardia e implementamos módulos de IA donde generen ahorro real, con avances semanales probados.',
    deliverable: 'Avances semanales probados',
  },
  {
    number: '04',
    title: 'Puesta en Marcha y Soporte',
    duration: 'Etapa 4',
    description:
      'Implementamos el sistema en tu empresa, capacitamos a tu personal y te acompañamos para seguir evolucionando el software conforme creces.',
    deliverable: 'Capacitación + soporte continuo',
  },
];

export const VALUE_BLOCKS: ValueBlock[] = [
  {
    eyebrow: 'MEJORAS CON SOFTWARE A LA MEDIDA',
    title: 'Deja atrás las hojas de Excel y opera con aplicaciones hechas para tu negocio',
    description:
      'Muchas empresas frenan su crecimiento porque intentan adaptar su operación a programas genéricos o procesos manuales. Desarrollamos software que se ajusta exactamente a tu forma de vender, controlar inventario y atender clientes.',
    bullets: [
      'Agiliza cotizaciones, pedidos de mayoreo y seguimiento de clientes en un solo sistema.',
      'Reduce errores humanos en precios, existencias y facturación desde el primer mes.',
      'Obtén una herramienta propia que evoluciona contigo sin pagar rentas por usuario.',
    ],
    badge: 'Adaptado a tu operación',
    image: softwareMayoreoImg,
    imageAlt: 'Equipo empresarial revisando una aplicación de venta por mayoreo e inventarios en oficina moderna',
    captionTitle: 'Venta por mayoreo y control comercial',
    captionDetail: 'Pedidos, precios por cliente e inventarios sincronizados al instante.',
    accent: 'lime',
  },
  {
    eyebrow: 'MONITOREO Y VISIBILIDAD TOTAL',
    title: 'Información clara en tiempo real para tomar mejores decisiones',
    description:
      'Con un sistema de monitoreo y control desarrollado a tus requerimientos, la dirección y los supervisores ven exactamente qué está pasando en cada área o sucursal sin esperar reportes manuales.',
    bullets: [
      'Tableros claros con ventas del día, desempeño operativo, entregas y alertas clave.',
      'Accesos por perfil para que cada colaborador vea y gestione solo lo que le corresponde.',
      'Atención cercana y directa desde Teziutlán, Puebla para clientes en todo el país.',
    ],
    badge: 'Control en tiempo real',
    image: monitoreoOpsImg,
    imageAlt: 'Colaboradores analizando paneles de monitoreo operativo en computadoras de oficina',
    captionTitle: 'Monitoreo operativo centralizado',
    captionDetail: 'Supervisión de sucursales, alertas e indicadores desde cualquier dispositivo.',
    accent: 'indigo',
  },
  {
    id: 'ia-vanguardia',
    eyebrow: 'TECNOLOGÍA DE VANGUARDIA E IA',
    title: 'Implementaciones de IA para tus aplicaciones actuales o desarrollos completamente nuevos',
    description:
      'Trabajamos de la mano con tecnologías de vanguardia para que tu empresa aproveche la Inteligencia Artificial de forma práctica y segura, ya sea integrándola en el software que hoy utilizas o diseñando una solución nueva desde cero.',
    bullets: [
      'Conecta asistentes inteligentes, resúmenes ejecutivos y consultas rápidas a tus sistemas actuales sin empezar de cero.',
      'Automatiza lectura de documentos, clasificación de pedidos y predicción de demanda o inventarios.',
      'Arquitecturas modernas y privadas: la información de tu empresa siempre permanece bajo tu control.',
    ],
    badge: 'Apps existentes o nuevas',
    image: iaVanguardiaImg,
    imageAlt: 'Ingenieros de software implementando soluciones de Inteligencia Artificial y tecnología de vanguardia en oficina corporativa',
    captionTitle: 'Inteligencia Artificial aplicada al negocio',
    captionDetail: 'Integración directa sobre sistemas vigentes o plataformas nuevas a la medida.',
    accent: 'indigo',
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    value: '-65%',
    label: 'Menos trabajo manual',
    detail: 'Automatización de pedidos, reportes y procesos con apoyo de IA',
  },
  {
    value: '100%',
    label: 'A la medida de tu empresa',
    detail: 'Cada pantalla y regla se construye según tus requerimientos reales',
  },
  {
    value: '24/7',
    label: 'Monitoreo y control',
    detail: 'Consulta ventas, inventarios y operación en tiempo real',
  },
  {
    value: '5+',
    label: 'Ciudades clave en México',
    detail: 'Clientes en Puebla, CDMX, Guadalajara, Monterrey y Tijuana',
  },
];

export const FOOTER_SOLUTIONS = [
  { label: 'Aplicación de venta por mayoreo', href: '#desarrollos' },
  { label: 'Sistemas de monitoreo operativo', href: '#desarrollos' },
  { label: 'Software a la medida de tu empresa', href: '#beneficios' },
  { label: 'Implementación de IA en apps nuevas o existentes', href: '#ia-vanguardia' },
];

export const FOOTER_COMPANY = [
  { label: 'Desarrollos', href: '#desarrollos' },
  { label: 'Mejoras e IA', href: '#beneficios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Metodología', href: '#metodologia' },
  { label: 'Cobertura en México', href: '#cobertura' },
  { label: 'Agendar consulta', href: '#contacto' },
];

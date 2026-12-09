export const SITE_NAME = 'Rangel Designs Studio';
export const FOUNDER_NAME = 'Armando Rangel';
export const FOUNDER_JOB_TITLE = 'Fundador y responsable de proyectos';
export const FOUNDER_PROFILE_PATH = '/autor/armando-rangel/';
export const SITE_LAST_REVIEWED = '2026-12-09';
export const BUSINESS_EMAIL = import.meta.env.PUBLIC_BUSINESS_EMAIL || 'hola@rangel.design';
export const BUSINESS_PHONE = import.meta.env.PUBLIC_BUSINESS_PHONE || '+56 9 8300 6611';
export const WHATSAPP_NUMBER = import.meta.env.PUBLIC_WHATSAPP_NUMBER || '56983006611';
export const WHATSAPP_BASE_URL = (import.meta.env.PUBLIC_WHATSAPP_URL || `https://wa.me/${WHATSAPP_NUMBER}`)
  .split('?')[0];
export const buildWhatsAppUrl = (message: string) => `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
export const WHATSAPP_URL = buildWhatsAppUrl('Hola, quiero cotizar un proyecto de diseño web o SEO con RDS.');
export const SOCIAL_LINKS: { label: string; href: string }[] = (import.meta.env.PUBLIC_SOCIAL_PROFILES || '')
  .split(',')
  .map((href: string) => href.trim())
  .filter(Boolean)
  .map((href: string) => ({
    label: href.replace(/^https?:\/\/(?:www\.)?/, '').split('/')[0],
    href,
  }));
export const SITE_DESCRIPTION = 'Diseño web y SEO local para pymes y profesionales de Santiago y Chile. Creamos sitios claros, rápidos y preparados para captar consultas.';
export const SERVICE_AREA = 'Chile y Latinoamérica';

export const SERVICES = [
  {
    number: '01',
    slug: '/diseno-web/',
    title: 'Diseño y desarrollo web',
    shortTitle: 'Diseño web',
    description: 'Una web clara, responsive y preparada con SEO inicial para presentar tu negocio y captar solicitudes.',
    tag: 'WEB + VISIBILITY',
    tone: 'violet',
  },
  {
    number: '02',
    slug: '/seo/',
    title: 'Posicionamiento SEO mensual',
    shortTitle: 'Posicionamiento SEO',
    description: 'Trabajo continuo en SEO técnico, contenidos y visibilidad local, con alcance y métricas definidos.',
    tag: 'SEARCH + AI GROWTH',
    tone: 'orange',
  },
  {
    number: '03',
    slug: '/auditoria-seo/',
    title: 'Auditoría SEO para sitios existentes',
    shortTitle: 'Auditoría SEO',
    description: 'Primero entendemos la plataforma, el estado del sitio y los riesgos; después definimos qué corregir.',
    tag: 'DIAGNÓSTICO ANTES DE INTERVENIR',
    tone: 'mint',
  },
  {
    number: '04',
    slug: '/seo-local/',
    title: 'SEO local y páginas por zona',
    shortTitle: 'SEO local',
    description: 'Páginas locales útiles para comunas y zonas donde el negocio realmente presta sus servicios.',
    tag: 'COBERTURA REAL',
    tone: 'orange',
  },
  {
    number: '05',
    slug: '/seo-ia/',
    title: 'GEO y AEO: visibilidad en respuestas de IA',
    shortTitle: 'GEO + AEO',
    description: 'Contenido claro, estructura sólida y datos verificables para facilitar la comprensión de buscadores y asistentes.',
    tag: 'SEARCH + AI GROWTH',
    tone: 'violet',
  },
];

export const NAV_ITEMS = [
  { href: '/servicios/', label: 'Servicios' },
  { href: '/precios/', label: 'Precios' },
  { href: '/proyectos/', label: 'Proyectos' },
  { href: '/blog/', label: 'Ideas' },
  { href: '/preguntas-frecuentes/', label: 'FAQ' },
  { href: '/estudio/', label: 'Estudio' },
];

// Datos del negocio. NAP (dirección/teléfono) son PLACEHOLDERS — completar con los reales
// para que el geo-SEO y los datos estructurados rankeen de verdad.
export const SITE_URL = "https://adiosvellos-web.vercel.app"; // cambiar al dominio real

// Token de Google Search Console (método "Etiqueta HTML"). Pegar el valor del
// content="..." que da GSC y desplegar → la verificación pasa sola.
export const GOOGLE_SITE_VERIFICATION = "";

export const NEGOCIO = {
  nombre: "Adiós Vellos",
  tagline: "Dile adiós a los vellos",
  servicio: "Depilación láser de diodo",
  descripcion:
    "Depilación láser de diodo en Cúcuta, Ibagué y Barranquilla. Resultados duraderos, seguros y para todo tipo de piel.",
  instagram: "https://www.instagram.com/adiosvellos_col/",
  instagramUser: "@adiosvellos_col",
  whatsapp: "573223279484", // número único de contacto (Cúcuta e Ibagué)
  horario: "Lunes a sábado · 7:00 a.m. – 6:00 p.m.",
};

export type Sede = {
  slug: string;
  ciudad: string;
  departamento: string;
  direccion: string;
  telefono: string; // formato visible
  whatsapp?: string; // dígitos para wa.me (57 + móvil)
  mapsUrl: string; // link Google Maps (vacío => se arma una búsqueda con la dirección)
  geo?: { lat: number; lng: number };
};

export const SEDES: Sede[] = [
  { slug: "cucuta", ciudad: "Cúcuta", departamento: "Norte de Santander", direccion: "Calle 2N # 0A-40, Barrio Lleras", telefono: "+57 322 327 9484", whatsapp: "573223279484", mapsUrl: "https://www.google.com/maps/place/Adi%C3%B3s+Vellos+Colombia/@7.8998193,-72.5044539,17z/data=!3m1!4b1!4m6!3m5!1s0x8e66454b7da8657d:0xca2e1c9f5eb5ac02!8m2!3d7.8998193!4d-72.501879", geo: { lat: 7.8998193, lng: -72.501879 } },
  { slug: "ibague", ciudad: "Ibagué", departamento: "Tolima", direccion: "Cra. 4D # 35-51, Barrio Cádiz", telefono: "+57 322 327 9484", whatsapp: "573223279484", mapsUrl: "" },
  { slug: "barranquilla", ciudad: "Barranquilla", departamento: "Atlántico", direccion: "", telefono: "", mapsUrl: "" },
];

export const getSede = (slug: string) => SEDES.find((s) => s.slug === slug);

export const ZONAS = [
  { nombre: "Axilas", desc: "Una de las zonas más solicitadas. Sesiones rápidas y cómodas." },
  { nombre: "Piernas completas", desc: "Adiós a la cuchilla y la cera para siempre." },
  { nombre: "Bozo y rostro", desc: "Tratamiento preciso para zonas delicadas." },
  { nombre: "Bikini", desc: "Resultados duraderos con máxima higiene y cuidado." },
  { nombre: "Espalda y pecho", desc: "Ideal para zonas amplias, en menos tiempo." },
  { nombre: "Brazos", desc: "Piel suave y libre de vello de forma permanente." },
];

// Equipo — PLACEHOLDERS. Completar con nombres, roles y credenciales reales
// (clave para E-E-A-T y confianza en un negocio de salud/estética).
export const EQUIPO = [
  { nombre: "[Nombre de la fundadora]", rol: "Fundadora y directora", cred: "[años de experiencia · formación]" },
  { nombre: "[Nombre]", rol: "Técnica certificada en láser", cred: "[certificación del equipo de diodo]" },
  { nombre: "[Nombre]", rol: "Cosmetóloga", cred: "[credencial / registro]" },
];

// Año de fundación (placeholder)
export const FUNDACION = "[año]";

export const FAQ = [
  { q: "¿La depilación láser de diodo sirve para todo tipo de piel?", a: "Sí. El láser de diodo es seguro y eficaz en una amplia gama de fototipos. En tu primera valoración definimos los parámetros ideales para tu piel." },
  { q: "¿Cuántas sesiones necesito?", a: "Depende de la zona y tu tipo de vello, pero en general entre 6 y 10 sesiones, espaciadas cada 4 a 6 semanas." },
  { q: "¿Es doloroso?", a: "El cabezal frío del diodo lo hace mucho más tolerable que otros métodos. La mayoría lo describe como un leve calor." },
  { q: "¿Cómo me preparo para la sesión?", a: "Llegá con la zona rasurada, sin cremas ni bronceado reciente. En la valoración te damos todas las indicaciones." },
  { q: "¿Dónde están ubicados?", a: "Tenemos sede en Cúcuta (Calle 2N # 0A-40, Barrio Lleras) e Ibagué (Cra. 4D # 35-51, Barrio Cádiz), y estamos abriendo en Barranquilla. Escribinos por WhatsApp al 322 327 9484. Atendemos de lunes a sábado de 7:00 a.m. a 6:00 p.m." },
];

// Configuración de las páginas de categoría (SEO + contenido).
import { UPLOADS as U } from "@/lib/cms";


export type CategoryConfig = {
  slug: string;
  catId: number;
  excludeCatId?: number;
  eyebrow: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  image: string;
  intro: string[];
  faq: { q: string; a: string }[];
  subcategories?: { label: string; href: string }[];
};

// --- Nombres públicos de categoría -------------------------------------------
// La taxonomía de WooCommerce todavía conserva nombres heredados ("Asientos",
// "Sofás Angulares"). En la comunicación de LaFab nunca se dice "asientos":
// siempre "sofá" / "sofás". Este mapa traduce el nombre que llega de la API al
// nombre que ve el cliente, para no depender de un cambio en el backend.
const CATEGORY_LABELS: Record<string, string> = {
  asientos: "Sofás",
  dormitorio: "Alcobas",
  camas: "Alcobas",
  "sofas angulares": "Sofás en L",
  "sofás angulares": "Sofás en L",
  "sofas en l (angulares)": "Sofás en L",
  "sofás en l (angulares)": "Sofás en L",
};

/** Devuelve el nombre público de una categoría de WooCommerce. */
export function catLabel(name?: string | null): string {
  if (!name) return "";
  const hit = CATEGORY_LABELS[name.trim().toLowerCase()];
  if (hit) return hit;
  // Red de seguridad: si aparece cualquier variante de "asiento(s)", se traduce.
  return name
    .replace(/\bAsientos\b/g, "Sofás")
    .replace(/\basientos\b/g, "sofás")
    .replace(/\bAsiento\b/g, "Sofá")
    .replace(/\basiento\b/g, "sofá")
    .replace(/\s*\(angulares?\)/gi, "")
    .replace(/\bAngulares\b/g, "en L")
    .replace(/\bangulares\b/g, "en L")
    .replace(/\bSeccionales\b/g, "en L")
    .replace(/\bseccionales\b/g, "en L")
    .replace(/\bSeccional\b/g, "en L")
    .replace(/\bseccional\b/g, "en L")
    .replace(/\bEsquineros\b/g, "en L")
    .replace(/\besquineros\b/g, "en L")
    .replace(/\bEsquinero\b/g, "en L")
    .replace(/\besquinero\b/g, "en L");
}

export const CATEGORIES: Record<string, CategoryConfig> = {
  sofas: {
    slug: "sofas",
    catId: 102, // Sofás (incluye lineales y en L)
    excludeCatId: 103, // excluye Poltronas
    eyebrow: "Sofás",
    h1: "Sofás a la medida en Medellín",
    metaTitle: "Sofás a la medida en Medellín: lineales y en L",
    metaDescription:
      "Más de 20 modelos que fabricamos en el taller de Itagüí con la medida, la tela y el color que elijas. Antifluido y pet friendly. Envío a toda Colombia.",
    keywords: [
      "sofás a la medida Medellín",
      "sofás en L Medellín",
      "sofás angulares Medellín",
      "sofá pet friendly Medellín",
    ],
    image: `${U}/2026/07/3.webp`,
    intro: [
      "En LaFab diseñamos y fabricamos sofás a la medida en Medellín, con fabricación propia en nuestro taller de Itagüí. Cada sofá se adapta a tu espacio: eliges las medidas, la tela y el color para lograr la comodidad y el estilo que buscas.",
      "Trabajamos sofás lineales y sofás en L con telas antifluido y opciones pet friendly, espumas certificadas y estructuras en madera inmunizada para que duren años. El envío está incluido en Medellín y su área metropolitana, con envío a las principales ciudades del país.",
    ],
    faq: [
      { q: "¿Puedo elegir la medida del sofá?", a: "Sí. Fabricamos cada sofá a la medida: adaptamos el largo, la profundidad y la configuración a tu sala." },
      { q: "¿Qué telas manejan?", a: "Telas seleccionadas por su resistencia y fácil mantenimiento, con opciones antifluido y pet friendly, ideales para hogares con mascotas." },
      { q: "¿Cuánto tarda la fabricación?", a: "Depende del modelo y las especificaciones; te confirmamos el plazo exacto al momento de la cotización y te mantenemos informado." },
      { q: "¿Hacen envíos?", a: "Sí. En Medellín y su área metropolitana el envío está incluido en el precio; a las demás ciudades capitales tiene un costo adicional de $200.000." },
    ],
    subcategories: [
      { label: "Sofás lineales", href: "/sofas-lineales" },
      { label: "Sofás en L", href: "/sofas-en-l" },
    ],
  },

  "sofas-lineales": {
    slug: "sofas-lineales",
    catId: 105, // Sofás Lineales
    eyebrow: "Sofás lineales",
    h1: "Sofás lineales a la medida en Medellín",
    metaTitle: "Sofás lineales a la medida en Medellín",
    metaDescription:
      "Desde dos puestos hasta el largo que te sirva, en la tela y el color que elijas. Fabricación propia en el taller de Itagüí y envío a toda Colombia.",
    keywords: [
      "sofás lineales Medellín",
      "sofá lineal a la medida",
      "sofá de 3 puestos Medellín",
    ],
    image: `${U}/2026/07/3.webp`,
    intro: [
      "Fabricamos sofás lineales a la medida en Medellín, ese clásico que le sienta bien a cualquier sala. Un solo cuerpo, líneas limpias y toda la comodidad, con las dimensiones exactas de tu espacio.",
      "Eliges el largo, la tela y el color. Trabajamos telas antifluido y pet friendly, espumas de buena densidad y estructuras en madera para que el sofá dure. Fabricación propia en nuestro taller de Itagüí y envío incluido en Medellín.",
    ],
    faq: [
      { q: "¿De cuántos puestos hacen los sofás lineales?", a: "Los fabricamos a la medida: desde dos puestos hasta el largo que necesites para tu sala." },
      { q: "¿Qué telas puedo elegir?", a: "Telas antifluido y pet friendly, fáciles de limpiar, en varios colores." },
      { q: "¿Cuánto tarda la fabricación?", a: "Depende del modelo; te confirmamos el plazo exacto al cotizar." },
      { q: "¿Incluye envío?", a: "En Medellín y su área metropolitana está incluido en el precio; a las demás ciudades capitales tiene un costo adicional de $200.000." },
    ],
    subcategories: [
      { label: "Ver todos los sofás", href: "/sofas" },
      { label: "Sofás en L", href: "/sofas-en-l" },
    ],
  },

  "sofas-en-l": {
    slug: "sofas-en-l",
    catId: 118, // Sofás Angulares
    eyebrow: "Sofás en L",
    h1: "Sofás en L a la medida en Medellín",
    metaTitle: "Sofás en L a la medida en Medellín",
    metaDescription:
      "Aprovechas la esquina y sumas puestos sin ocupar más sala. Eliges el largo de cada lado, hacia dónde va la esquina y la tela. Envío a toda Colombia.",
    keywords: [
      "sofás en L Medellín",
      "sofás angulares Medellín",
      "sofá en L a la medida",
    ],
    image: `${U}/2026/07/6.webp`,
    intro: [
      "Fabricamos sofás en L a la medida en Medellín, ideales para aprovechar la esquina y sumar puestos sin ocupar más espacio del necesario. Perfectos para familias y para las tardes de película en casa.",
      "Los adaptamos al lado que necesites (izquierdo o derecho) y a las dimensiones de tu sala. Telas antifluido y pet friendly, espumas de calidad y estructura en madera. Fabricación propia en Itagüí y envío incluido en Medellín.",
    ],
    faq: [
      { q: "¿El sofá en L viene con la esquina a la izquierda o a la derecha?", a: "Como quieras: lo fabricamos a la medida con la esquina del lado que mejor se acomode a tu sala." },
      { q: "¿Cuántos puestos tiene un sofá en L?", a: "Depende de la medida que elijas; al ser a la medida, ajustamos el largo de cada lado." },
      { q: "¿Qué telas manejan?", a: "Telas antifluido y pet friendly, resistentes y fáciles de limpiar, en varios tonos." },
      { q: "¿Hacen envíos?", a: "En Medellín y su área metropolitana está incluido en el precio; a las demás ciudades capitales tiene un costo adicional de $200.000." },
    ],
    subcategories: [
      { label: "Ver todos los sofás", href: "/sofas" },
      { label: "Sofás lineales", href: "/sofas-lineales" },
    ],
  },

  comedores: {
    slug: "comedores",
    catId: 154, // Comedor
    eyebrow: "Comedores",
    h1: "Comedores de madera en Medellín",
    metaTitle: "Comedores de madera en Medellín: 4, 6 y 8 puestos",
    metaDescription:
      "Mesa y sillas en roble, con base en madera o en hierro, hechas a la medida en nuestro taller de Itagüí. Eliges puestos y acabado. Envío a toda Colombia.",
    keywords: [
      "comedores de madera Medellín",
      "mesa de comedor 6 puestos",
      "comedor a la medida Medellín",
    ],
    image: `${U}/2025/01/WITTEN-1.jpg`,
    intro: [
      "Fabricamos comedores de madera a la medida en Medellín, pensados para reunir a los tuyos alrededor de una buena mesa. Diseño propio, maderas cálidas y acabados impecables que aportan calidez a tu espacio.",
      "Disponibles en distintos puestos (4, 6 y más), con la posibilidad de elegir medidas y color para que combinen perfecto con tu comedor. Fabricación propia en nuestro taller de Itagüí y envío incluido en Medellín y el área metropolitana.",
    ],
    faq: [
      { q: "¿De cuántos puestos fabrican los comedores?", a: "Fabricamos comedores de 4, 6 y más puestos, ajustando la medida a tu espacio." },
      { q: "¿En qué materiales trabajan?", a: "Maderas seleccionadas con acabados de calidad; puedes elegir el color para que combine con tu ambiente." },
      { q: "¿Puedo pedir una medida especial?", a: "Sí, todo se fabrica a la medida. Cuéntanos el espacio disponible y lo adaptamos." },
      { q: "¿Incluye envío?", a: "En Medellín y su área metropolitana está incluido en el precio; a las demás ciudades capitales tiene un costo adicional de $200.000." },
    ],
  },

  alcobas: {
    slug: "alcobas",
    catId: 95, // Alcobas
    eyebrow: "Alcobas",
    // En LaFab una alcoba es el conjunto completo: espaldar, base de cama y dos
    // mesas de noche. No se dice "cama" para referirse al conjunto, aunque el
    // término sí se conserva en el texto de SEO porque es lo que la gente busca.
    h1: "Alcobas a la medida en Medellín",
    metaTitle: "Juegos de alcoba a la medida en Medellín",
    metaDescription:
      "Espaldar tapizado, base de cama y dos mesas de noche, en matrimonial, queen o king. Lo fabricamos en el taller de Itagüí y lo llevamos a toda Colombia.",
    keywords: [
      "alcobas a la medida Medellín",
      "camas tapizadas Medellín",
      "cama matrimonial a la medida",
      "cama king a la medida Medellín",
    ],
    image: `${U}/2025/05/VASSUE.jpg`,
    intro: [
      "Fabricamos alcobas a la medida en Medellín para que tu espacio de descanso sea un verdadero refugio. Cada alcoba es un conjunto completo: espaldar tapizado, base de cama y dos mesas de noche, con diseño propio, estructura en madera inmunizada y tapizados cómodos y resistentes.",
      "Elige el tamaño (matrimonial, queen o king), la tela y el color. Todo se fabrica en nuestro taller de Itagüí, con envío incluido en Medellín y su área metropolitana y envío a otras ciudades del país.",
    ],
    faq: [
      { q: "¿Qué incluye la alcoba?", a: "El conjunto completo: el espaldar tapizado, la base de cama y dos mesas de noche. No es solo la cama." },
      { q: "¿Qué tamaños manejan?", a: "Fabricamos alcobas matrimoniales, queen y king, y adaptamos medidas especiales si lo necesitas." },
      { q: "¿La estructura es resistente?", a: "Sí: estructura en madera de pino inmunizado y ensambles reforzados para larga durabilidad." },
      { q: "¿Puedo elegir la tela y el color?", a: "Claro. Eliges el tapizado y el color para que combine con tu alcoba." },
      { q: "¿Hacen envíos fuera de Medellín?", a: "Sí. En Medellín y su área metropolitana el envío está incluido en el precio; a las demás ciudades capitales tiene un costo adicional de $200.000." },
    ],
  },

  poltronas: {
    slug: "poltronas",
    catId: 103, // Poltronas
    eyebrow: "Poltronas",
    h1: "Poltronas a la medida en Medellín",
    metaTitle: "Poltronas modernas a la medida en Medellín",
    metaDescription:
      "La silla poltrona que le falta a tu sala o a tu alcoba: eliges tela, color y medidas, y la fabricamos en el taller de Itagüí. Envío a toda Colombia.",
    keywords: [
      "poltronas Medellín",
      "poltrona a la medida",
      "poltrona decorativa Medellín",
    ],
    image: `${U}/2026/07/2.webp`,
    intro: [
      "Fabricamos poltronas a la medida en Medellín: ese rincón cómodo y con estilo que le hace falta a tu sala o a tu alcoba. Diseño propio y tapizados de calidad, en la tela y el color que prefieras.",
      "Cada poltrona se fabrica en nuestro taller de Itagüí con materiales seleccionados y acabados impecables. Envío incluido en Medellín y el área metropolitana, y envío a otras ciudades del país.",
    ],
    faq: [
      { q: "¿Puedo elegir la tela de la poltrona?", a: "Sí, personalizas tela y color; tenemos opciones resistentes y fáciles de limpiar." },
      { q: "¿Son cómodas para leer o descansar?", a: "Están diseñadas para el uso diario, con espumas de calidad que ofrecen buen soporte y confort." },
      { q: "¿Se fabrican a la medida?", a: "Todas nuestras piezas son de fabricación propia y a la medida de lo que necesites." },
      { q: "¿Incluyen envío?", a: "En Medellín y su área metropolitana está incluido en el precio; a las demás ciudades capitales tiene un costo adicional de $200.000." },
    ],
  },
};

/**
 * Ruta de categoría a la que pertenece un producto, para las migas de pan.
 *
 * Se elige la categoría más específica que tenga: un sofá en L debe llevar a
 * /sofas-en-l y no a /sofas, que es su categoría padre y la que WooCommerce
 * devuelve de primera. Sin esto, desde cualquier ficha solo se podía volver a
 * la tienda entera.
 */
export function rutaDeCategoria(
  cats?: { id: number; name?: string }[] | null
): { label: string; href: string } | null {
  if (!cats?.length) return null;
  const ids = new Set(cats.map((c) => c.id));
  // De la más específica a la más general.
  const orden = [
    "sofas-en-l",
    "sofas-lineales",
    "comedores",
    "alcobas",
    "poltronas",
    "sofas",
  ] as const;
  for (const clave of orden) {
    const cfg = CATEGORIES[clave];
    if (cfg && ids.has(cfg.catId)) {
      return { label: cfg.eyebrow, href: `/${cfg.slug}` };
    }
  }
  return null;
}

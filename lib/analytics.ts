// Eventos de e-commerce para GA4 + Meta Pixel. Solo cliente.
// Se llaman desde componentes "use client"; si los scripts aún no cargaron,
// gtag/fbq no existen y simplemente no se dispara (sin errores).

type Trackable = { id: number | string; name: string; price: number };
type LineItem = { id: number | string; name: string; price: number; qty: number };

const CUR = "COP";

function gtag(...args: unknown[]) {
  if (typeof window === "undefined") return;
  (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.(...args);
}
function fbq(...args: unknown[]) {
  if (typeof window === "undefined") return;
  (window as unknown as { fbq?: (...a: unknown[]) => void }).fbq?.(...args);
}

export function trackViewItem(p: Trackable) {
  gtag("event", "view_item", {
    currency: CUR,
    value: p.price,
    items: [{ item_id: String(p.id), item_name: p.name, price: p.price, quantity: 1 }],
  });
  fbq("track", "ViewContent", {
    content_ids: [String(p.id)],
    content_name: p.name,
    content_type: "product",
    value: p.price,
    currency: CUR,
  });
}

export function trackAddToCart(p: Trackable, qty = 1) {
  const value = p.price * qty;
  gtag("event", "add_to_cart", {
    currency: CUR,
    value,
    items: [{ item_id: String(p.id), item_name: p.name, price: p.price, quantity: qty }],
  });
  fbq("track", "AddToCart", {
    content_ids: [String(p.id)],
    content_name: p.name,
    content_type: "product",
    value,
    currency: CUR,
  });
}

export function trackBeginCheckout(items: LineItem[], value: number) {
  gtag("event", "begin_checkout", {
    currency: CUR,
    value,
    items: items.map((i) => ({
      item_id: String(i.id),
      item_name: i.name,
      price: i.price,
      quantity: i.qty,
    })),
  });
  fbq("track", "InitiateCheckout", {
    content_ids: items.map((i) => String(i.id)),
    content_type: "product",
    num_items: items.reduce((s, i) => s + i.qty, 0),
    value,
    currency: CUR,
  });
}

// La compra es el único evento que de verdad importa para la pauta: sin él,
// Meta no puede optimizar por ventas ni se puede medir el retorno. Se dispara
// en /gracias con lo que el checkout dejó guardado antes de irse a Bold.
export function trackPurchase(pedido: string, items: LineItem[], value: number) {
  gtag("event", "purchase", {
    transaction_id: pedido,
    currency: CUR,
    value,
    items: items.map((i) => ({
      item_id: String(i.id),
      item_name: i.name,
      price: i.price,
      quantity: i.qty,
    })),
  });
  fbq("track", "Purchase", {
    content_ids: items.map((i) => String(i.id)),
    content_type: "product",
    num_items: items.reduce((s, i) => s + i.qty, 0),
    value,
    currency: CUR,
  });
}

// Lo que el checkout guarda justo antes de mandar al cliente a pagar.
// Va en localStorage, no en sessionStorage: Bold abre su pasarela en otra
// pestaña (y en el celular a veces en la app del banco), así que al volver
// la pestaña puede ser otra y sessionStorage ya no existiría. Por eso la
// compra del 2 de diciembre nunca llegó a GA4.
export const CLAVE_COMPRA = "lafab_compra";
// Pedidos cuya venta ya se reportó, para no contarla dos veces si el cliente
// recarga /gracias o vuelve al enlace días después.
export const CLAVE_ENVIADAS = "lafab_compras_enviadas";
const VIGENCIA_COMPRA_MS = 6 * 60 * 60 * 1000;
const MAX_ENVIADAS = 20;

export type CompraPendiente = {
  pedido: string;
  items: LineItem[];
  total: number;
  /** Cédula o NIT con el que se factura. Se le muestra al cliente al volver. */
  documento?: string;
  /** Cuándo la guardó el checkout, para descartar compras viejas. */
  guardadaEn?: number;
};

export function guardaCompra(c: CompraPendiente) {
  const dato = JSON.stringify({ ...c, guardadaEn: Date.now() });
  try {
    localStorage.setItem(CLAVE_COMPRA, dato);
  } catch {
    // Navegación privada o almacenamiento bloqueado: queda el respaldo por URL.
  }
  try {
    sessionStorage.setItem(CLAVE_COMPRA, dato);
  } catch {
    // Igual que arriba: se pierde el evento, nunca la venta.
  }
}

// Devuelve la compra guardada una sola vez y la borra de los dos almacenes.
function tomaCompra(): CompraPendiente | null {
  let crudo: string | null = null;
  try {
    crudo = localStorage.getItem(CLAVE_COMPRA);
    localStorage.removeItem(CLAVE_COMPRA);
  } catch {
    crudo = null;
  }
  try {
    crudo = crudo || sessionStorage.getItem(CLAVE_COMPRA);
    sessionStorage.removeItem(CLAVE_COMPRA);
  } catch {
    // Sin almacenamiento: se sigue con lo que venga en la URL.
  }
  if (!crudo) return null;
  try {
    const c = JSON.parse(crudo) as CompraPendiente;
    if (!c || !Array.isArray(c.items) || !c.pedido) return null;
    // Una compra de hace horas ya no corresponde a este retorno del pago.
    if (c.guardadaEn && Date.now() - c.guardadaEn > VIGENCIA_COMPRA_MS) return null;
    return c;
  } catch {
    return null;
  }
}

function leeEnviadas(): string[] {
  try {
    const crudo = localStorage.getItem(CLAVE_ENVIADAS);
    const lista = crudo ? (JSON.parse(crudo) as unknown) : null;
    return Array.isArray(lista) ? lista.map(String) : [];
  } catch {
    return [];
  }
}

function marcaEnviada(pedido: string) {
  try {
    const lista = leeEnviadas().filter((p) => p !== pedido);
    lista.push(pedido);
    localStorage.setItem(
      CLAVE_ENVIADAS,
      JSON.stringify(lista.slice(-MAX_ENVIADAS))
    );
  } catch {
    // Sin almacenamiento no hay memoria de lo enviado; se prefiere reportar
    // de más antes que perder la venta.
  }
}

// Estados de WooCommerce que no son una venta. Los demás sí se reportan:
// el cliente solo llega a /gracias volviendo de la pasarela, y un pedido
// recién pagado puede aparecer todavía como "pending" mientras Bold confirma.
const ESTADOS_SIN_VENTA = new Set([
  "failed",
  "cancelled",
  "canceled",
  "refunded",
  "trash",
  "checkout-draft",
]);

/**
 * Registra la venta al volver del pago. Usa lo que guardó el checkout y, si
 * ya no está, cae a lo que trae la URL (?pedido=&total=&estado=), que es lo
 * que arma WooCommerce al redirigir. Devuelve el documento de facturación
 * para mostrárselo al cliente.
 */
export function registraCompraDeRetorno(params: {
  pedido: string | null;
  estado: string | null;
  total: string | null;
}): { documento?: string } {
  const compra = tomaCompra();
  const documento = compra?.documento;
  const pedido = compra?.pedido || params.pedido || "";
  if (!pedido) return { documento };
  if (ESTADOS_SIN_VENTA.has((params.estado || "").trim().toLowerCase()))
    return { documento };
  if (leeEnviadas().includes(pedido)) return { documento };
  const total = compra?.total ?? Number.parseFloat(params.total || "");
  if (!Number.isFinite(total) || total <= 0) return { documento };
  trackPurchase(pedido, compra?.items ?? [], total);
  marcaEnviada(pedido);
  return { documento };
}

export function trackContact(source = "whatsapp") {
  gtag("event", "generate_lead", { method: source });
  fbq("track", "Contact");
}

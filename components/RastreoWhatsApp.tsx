"use client";

// Mide TODOS los clics que se van a WhatsApp, estén donde estén.
//
// Antes esto vivía en el onClick del botón flotante y nada más. El problema es
// que el sitio enlaza a WhatsApp desde veinte sitios: el header, el hero, las
// fichas de producto, las categorías, el pie, las páginas de ciudad, las
// landings, el blog, el checkout. Solo uno de esos veinte estaba medido, así
// que la pregunta "cuánta gente nos escribe desde la web" no tenía respuesta
// posible: el panel enseñaba una porción pequeña y nadie sabía cuál.
//
// Escuchar en el documento y no enlace por enlace es a propósito. Un oyente
// delegado no hay que acordarse de ponerlo: el enlace a WhatsApp que alguien
// añada el año que viene queda medido solo. Si en vez de esto hubiera puesto
// veinte onClick, el primero que se olvide vuelve a abrir el hueco.
//
// Va en captura para que el evento salga antes de que el navegador se lleve la
// pestaña, y manda de dónde salió el clic, que es lo que convierte el dato en
// algo accionable: no es lo mismo que escriban desde la ficha del San Diego
// que desde el pie de la página de Bogotá.

import { useEffect } from "react";
import { trackContact } from "@/lib/analytics";

const ES_WHATSAPP = /(^|\.)whatsapp\.com$|(^|\.)wa\.me$/i;

function origenDelClic(enlace: HTMLAnchorElement): string {
  // Un data-wa en el enlace manda sobre la ruta: así el botón flotante y los
  // de la barra se distinguen entre sí aunque estén en la misma página.
  const marca = enlace.dataset.wa;
  if (marca) return marca;

  const ruta = window.location.pathname;
  return ruta === "/" ? "portada" : ruta.replace(/^\/|\/$/g, "").replace(/\//g, ":");
}

export default function RastreoWhatsApp() {
  useEffect(() => {
    function alHacerClic(e: MouseEvent) {
      const destino = e.target as Element | null;
      const enlace = destino?.closest?.("a");
      if (!enlace) return;

      // href puede ser relativo o traer cosas raras; si no parsea, no es
      // WhatsApp y no hay nada que medir.
      let host = "";
      try {
        host = new URL(enlace.href, window.location.href).hostname;
      } catch {
        return;
      }
      if (!ES_WHATSAPP.test(host)) return;

      trackContact(origenDelClic(enlace as HTMLAnchorElement));
    }

    document.addEventListener("click", alHacerClic, true);
    return () => document.removeEventListener("click", alHacerClic, true);
  }, []);

  return null;
}

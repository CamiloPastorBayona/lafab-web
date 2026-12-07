"use client";

// Moño de Navidad sobre el botón flotante de WhatsApp.
//
// Antes aquí hubo tres arbolitos y los tres quedaron mal. La conclusión, que
// vale la pena dejar escrita para el año que viene: a 56 píxeles un árbol no
// se lee. Tiene demasiado detalle (faldones, tronco, estrella, bolas) para el
// espacio que hay, y cualquier versión termina pareciendo un ícono barato. Un
// moño es una sola forma, con dos lazos y dos colas, y a ese tamaño se
// entiende de una.
//
// La regla de siempre: el círculo verde no se toca. Es lo que la gente
// reconoce de lejos y es el botón que más contactos trae del sitio.
//
// El rojo no está en la paleta de LaFab, y es a propósito: sobre el verde de
// WhatsApp cualquier dorado se perdería, y el rojo es justo lo que hace que
// se lea como navidad y no como un adorno cualquiera. Es el único sitio del
// sitio donde entra.

import { useEffect, useState } from "react";
import { navidadVigente } from "@/lib/navidad";

const ROJO = "#c0352f";
const ROJO_OSCURO = "#a8302b";
const NUDO = "#8f2622";

export default function MonoWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (navidadVigente()) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <span
      aria-hidden="true"
      // El right negativo no es un descuido: el moño mide 64 y el botón 56,
      // así que centrarlo sobre el círculo lo saca 4 píxeles por cada lado.
      className="pointer-events-none absolute bottom-[38px] right-[-4px]"
    >
      <svg viewBox="0 0 54 34" className="h-10 w-16">
        {/* Los dos lazos, en dos rojos para que el moño tenga volumen */}
        <path d="M27 17 C18 2 4 6 7 16 C9 23 20 21 27 17 Z" fill={ROJO_OSCURO} />
        <path d="M27 17 C36 2 50 6 47 16 C45 23 34 21 27 17 Z" fill={ROJO} />

        {/* Las colas, cayendo hacia el botón */}
        <path
          d="M27 17 C24 23 20 30 15 33"
          stroke={ROJO_OSCURO}
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d="M27 17 C30 23 34 30 39 33"
          stroke={ROJO}
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />

        {/* El nudo */}
        <circle cx="27" cy="17" r="4.5" fill={NUDO} />
      </svg>
    </span>
  );
}

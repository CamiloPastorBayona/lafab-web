"use client";

// Arbolito que se para sobre el botón flotante de WhatsApp.
//
// La regla que mandó el diseño: el círculo verde no se toca. Es lo que la
// gente reconoce de lejos y es el botón que más contactos trae del sitio;
// disfrazarlo de adorno costaría conversaciones.
//
// La primera versión dejaba el árbol asomando apenas por detrás y parecía una
// antena. Ahora el árbol sale casi entero por encima y solo el tronco queda
// tapado, así que el botón se lee como la base donde está plantado. Con eso
// el adorno se entiende de una y el botón sigue intacto.
//
// Va antes del círculo en el orden del DOM a propósito: así el navegador
// pinta el botón encima sin necesidad de pelear con z-index.

import { useEffect, useState } from "react";
import { navidadVigente } from "@/lib/navidad";

// El verde de WhatsApp, el mismo del botón: las bolas se leen como parte del
// adorno del botón y no como una calcomanía pegada encima.
const VERDE = "#25D366";

export default function ArbolWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (navidadVigente()) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[44px] right-[-2px]"
    >
      <svg viewBox="0 0 60 66" className="h-[66px] w-[60px]">
        {/* El tronco, que es justo lo que queda detrás del botón */}
        <rect x="26" y="50" width="8" height="12" rx="1.5" fill="#6b5a3e" />

        {/* Los tres faldones. Relleno oscuro para que el árbol se recorte
            sobre cualquier foto, y borde en oro como la guirnalda del header. */}
        <g
          fill="#0D0D0D"
          fillOpacity="0.88"
          stroke="#cabba0"
          strokeWidth="1.5"
          strokeLinejoin="round"
        >
          <path d="M30 7 19.5 23h21L30 7Z" />
          <path d="M30 17 14.5 38h31L30 17Z" />
          <path d="M30 29 9.5 54h41L30 29Z" />
        </g>

        {/* La estrella */}
        <path
          d="M30 1 31.6 4.9 35.5 6.5 31.6 8.1 30 12 28.4 8.1 24.5 6.5 28.4 4.9 30 1Z"
          fill="#cabba0"
        />

        {/* Las bolas, en el verde de WhatsApp */}
        <g fill={VERDE}>
          <circle cx="24.5" cy="20.5" r="2.7" />
          <circle cx="36" cy="33.5" r="3" />
          <circle cx="21" cy="36" r="2.4" />
          <circle cx="17" cy="48.5" r="3" />
          <circle cx="30" cy="45" r="2.5" />
          <circle cx="42.5" cy="49" r="2.7" />
        </g>

        {/* Un brillo tenue encima de cada bola para que no se vean planas */}
        <g fill="#ffffff" fillOpacity="0.55">
          <circle cx="23.7" cy="19.7" r="0.8" />
          <circle cx="35.1" cy="32.6" r="0.9" />
          <circle cx="20.3" cy="35.3" r="0.7" />
          <circle cx="16.1" cy="47.6" r="0.9" />
          <circle cx="29.2" cy="44.2" r="0.75" />
          <circle cx="41.7" cy="48.2" r="0.8" />
        </g>
      </svg>
    </span>
  );
}

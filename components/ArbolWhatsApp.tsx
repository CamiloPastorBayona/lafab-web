"use client";

// Arbolito que asoma por detrás del botón flotante de WhatsApp.
//
// La regla que mandó el diseño: el círculo verde no se toca. Es lo que la
// gente reconoce de lejos y es el botón que más contactos trae del sitio;
// disfrazarlo de adorno costaría conversaciones. Así que el árbol va detrás,
// sale por arriba y su base queda tapada por el propio botón.
//
// Las bolas son del verde de WhatsApp, no rojas, para que el adorno se lea
// como parte del botón y no como una calcomanía encima.
//
// Va antes del círculo en el orden del DOM a propósito: así el navegador
// pinta el botón encima sin necesidad de pelear con z-index.

import { useEffect, useState } from "react";
import { navidadVigente } from "@/lib/navidad";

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
      className="pointer-events-none absolute bottom-[30px] right-[6px]"
    >
      <svg viewBox="0 0 44 50" className="h-[50px] w-[44px]">
        {/* Los faldones. Relleno oscuro para que el árbol se recorte sobre
            cualquier foto, y borde en oro como la guirnalda del header. */}
        <g fill="#0D0D0D" fillOpacity="0.82" stroke="#cabba0" strokeWidth="1.2" strokeLinejoin="round">
          <path d="M22 6 13.5 19h17L22 6Z" />
          <path d="M22 15 9.5 31h25L22 15Z" />
          <path d="M22 25 6 43h32L22 25Z" />
        </g>

        {/* La estrella: cuatro puntas, apenas insinuada */}
        <path
          d="M22 1.5 23.2 4.4 26 5.6 23.2 6.8 22 9.7 20.8 6.8 18 5.6 20.8 4.4 22 1.5Z"
          fill="#cabba0"
        />

        {/* Las bolas, en el verde de WhatsApp */}
        <circle cx="17.5" cy="17.5" r="2.1" fill={VERDE} />
        <circle cx="27" cy="27.5" r="2.4" fill={VERDE} />
        <circle cx="15" cy="37" r="2.4" fill={VERDE} />
        <circle cx="30" cy="38.5" r="2.1" fill={VERDE} />

        {/* Un brillo tenue encima de cada bola para que no se vean planas */}
        <g fill="#ffffff" fillOpacity="0.5">
          <circle cx="16.9" cy="16.8" r="0.6" />
          <circle cx="26.3" cy="26.7" r="0.7" />
          <circle cx="14.3" cy="36.2" r="0.7" />
          <circle cx="29.4" cy="37.8" r="0.6" />
        </g>
      </svg>
    </span>
  );
}

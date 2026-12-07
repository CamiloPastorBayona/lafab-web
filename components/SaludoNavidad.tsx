"use client";

// Saludo de Navidad en el pie de página.
//
// Va aquí y no arriba por dos razones. La primera es que arriba ya vive la
// franja de temporada con el plazo de entrega, y dos avisos apilados sobre el
// header se leen como un error de maquetación. La segunda es que el pie es
// donde nadie espera un detalle, así que el que llega hasta abajo se lo
// encuentra de regalo.
//
// El árbol es de línea, del mismo grosor que los iconos del pie, para que
// parezca parte del sitio y no una estampita pegada encima.

import { useEffect, useState } from "react";
import { NAVIDAD, navidadVigente } from "@/lib/navidad";

export default function SaludoNavidad() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (navidadVigente()) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div className="border-t border-white/10">
      <div className="mx-auto flex max-w-site items-center justify-center gap-3 px-4 py-6 md:px-6">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-7 w-7 shrink-0 text-gold"
          aria-hidden="true"
        >
          {/* Tres faldones y el tronco */}
          <path d="M12 3.2 8.4 8.6h7.2L12 3.2Z" />
          <path d="M12 7.6 7.2 13.4h9.6L12 7.6Z" />
          <path d="M12 12.2 6 18.8h12L12 12.2Z" />
          <path d="M10.7 18.8v2h2.6v-2" />
          {/* La estrella, apenas insinuada */}
          <path d="M12 1.2v1.1M10.7 1.9l.5.8M13.3 1.9l-.5.8" />
        </svg>

        <p className="text-center text-sm tracking-wide text-white/70">
          {NAVIDAD.saludo}
        </p>
      </div>
    </div>
  );
}

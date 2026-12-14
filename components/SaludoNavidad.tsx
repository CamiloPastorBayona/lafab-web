"use client";

// Saludo de Navidad en el pie de página.
//
// Va aquí y no arriba por dos razones. La primera es que arriba ya vive la
// franja de temporada con el plazo de entrega, y dos avisos apilados sobre el
// header se leen como un error de maquetación. La segunda es que el pie es
// donde nadie espera un detalle, así que el que llega hasta abajo se lo
// encuentra de regalo.
//
// Va sin icono. Hubo un arbolito de línea al lado y se veía hecho a pulso,
// como los otros tres que se probaron en la intro y en el botón flotante. La
// frase sola se defiende mejor que cualquier dibujo a ese tamaño.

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
      <div className="mx-auto flex max-w-site items-center justify-center px-4 py-6 md:px-6">
        <p className="text-center text-sm tracking-wide text-white/70">
          {NAVIDAD.saludo}
        </p>
      </div>
    </div>
  );
}

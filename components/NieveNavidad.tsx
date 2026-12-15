"use client";

// Nieve sobre la portada.
//
// Empezó siendo destellos dorados y pasó a nieve por decisión de Camilo. Lo
// que se cuidó al cambiar: que no se viera de plantilla. Tres cosas ayudan.
//
//   · Los copos no son círculos blancos sólidos, son un degradado radial que
//     se desvanece en el borde. Un punto blanco duro sobre una foto cálida
//     canta a widget pegado; uno difuso parece luz.
//   · Caen entre 14 y 26 segundos, no en 6. La nieve rápida es nieve de
//     pantalla de carga.
//   · Se mecen de lado. El keyframe lleva un punto intermedio que los
//     desplaza a la derecha y los devuelve, para que no bajen por un riel.
//
// Son 26 y van solo en la portada. Encima de las fichas de producto taparían
// justo lo que el cliente fue a mirar.

import { useEffect, useState } from "react";
import { navidadVigente } from "@/lib/navidad";

// Fijos a propósito: con Math.random() el servidor y el navegador pintarían
// posiciones distintas y React protestaría por la hidratación.
const COPOS = [
  { x: 2, dur: 19, esp: 0.0, tam: 4, op: 0.45, giro: 18 },
  { x: 7, dur: 24, esp: 5.2, tam: 3, op: 0.35, giro: -14 },
  { x: 12, dur: 16, esp: 9.8, tam: 5, op: 0.55, giro: 22 },
  { x: 16, dur: 21, esp: 2.6, tam: 2, op: 0.3, giro: -9 },
  { x: 21, dur: 26, esp: 13.1, tam: 4, op: 0.4, giro: 26 },
  { x: 26, dur: 15, esp: 7.4, tam: 3, op: 0.5, giro: -18 },
  { x: 31, dur: 22, esp: 17.5, tam: 5, op: 0.45, giro: 12 },
  { x: 35, dur: 18, esp: 3.9, tam: 2, op: 0.3, giro: -24 },
  { x: 40, dur: 25, esp: 11.2, tam: 4, op: 0.5, giro: 20 },
  { x: 45, dur: 14, esp: 6.0, tam: 3, op: 0.4, giro: -11 },
  { x: 49, dur: 20, esp: 15.7, tam: 5, op: 0.55, giro: 16 },
  { x: 54, dur: 23, esp: 1.8, tam: 2, op: 0.28, giro: -20 },
  { x: 58, dur: 17, esp: 10.4, tam: 4, op: 0.45, giro: 24 },
  { x: 63, dur: 26, esp: 4.6, tam: 3, op: 0.35, giro: -15 },
  { x: 68, dur: 19, esp: 19.0, tam: 5, op: 0.5, giro: 10 },
  { x: 72, dur: 15, esp: 8.7, tam: 2, op: 0.3, giro: -22 },
  { x: 77, dur: 24, esp: 12.9, tam: 4, op: 0.45, giro: 18 },
  { x: 81, dur: 18, esp: 2.2, tam: 3, op: 0.4, giro: -13 },
  { x: 86, dur: 21, esp: 16.3, tam: 5, op: 0.5, giro: 21 },
  { x: 90, dur: 16, esp: 6.9, tam: 2, op: 0.32, giro: -17 },
  { x: 94, dur: 25, esp: 10.1, tam: 4, op: 0.42, giro: 14 },
  { x: 97, dur: 20, esp: 14.4, tam: 3, op: 0.35, giro: -25 },
  { x: 10, dur: 23, esp: 20.6, tam: 2, op: 0.28, giro: 19 },
  { x: 38, dur: 27, esp: 18.2, tam: 3, op: 0.33, giro: -8 },
  { x: 61, dur: 22, esp: 21.9, tam: 2, op: 0.3, giro: 23 },
  { x: 84, dur: 28, esp: 23.5, tam: 3, op: 0.38, giro: -12 },
];

export default function NieveNavidad() {
  const [visible, setVisible] = useState(false);

  // La vigencia se mira en el navegador, no al generar la página: las páginas
  // se sirven cacheadas y una comprobación en el servidor dejaría la nieve
  // cayendo en enero hasta que algo forzara a regenerarlas.
  useEffect(() => {
    if (navidadVigente()) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      {COPOS.map((c, i) => (
        <span
          key={i}
          className="lf-nieve absolute top-0 rounded-full"
          style={
            {
              left: `${c.x}%`,
              width: `${c.tam}px`,
              height: `${c.tam}px`,
              // Degradado en vez de blanco plano: el borde se desvanece y el
              // copo se lee como luz, no como un punto pegado encima.
              background:
                "radial-gradient(circle, rgba(255,255,255,.95) 0%, rgba(255,255,255,.55) 45%, rgba(255,255,255,0) 72%)",
              // La opacidad la gobierna el keyframe, que la lee de aquí:
              // ponerla como `opacity` no serviría porque la animación la pisa.
              "--lf-nieve-op": `${c.op}`,
              "--lf-nieve-x": `${c.giro}px`,
              animationDuration: `${c.dur}s`,
              animationDelay: `-${c.esp}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

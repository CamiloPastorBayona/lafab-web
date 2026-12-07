"use client";

// Destellos dorados cayendo sobre la portada.
//
// Por qué destellos y no copos: en Itagüí no nieva, y la foto del hero es una
// tarde cálida con montañas al fondo. Copos blancos encima pelean con esa luz
// y se ven de plantilla. Partículas doradas, pocas y lentas, leen como brillo
// y van con el oro que ya usa la marca.
//
// Son 18. Parece poco escrito aquí, pero sobre una foto en movimiento es
// justo: con más, el hero se ensucia y el texto deja de leerse. También pesa
// que esto corre en el móvil de alguien, y 18 elementos animados por CSS no
// los pinta la CPU, los pinta el compositor.
//
// El `lf-destello` de globals.css se detiene solo si el visitante pidió
// reducir el movimiento en su sistema.

import { useEffect, useState } from "react";
import { navidadVigente } from "@/lib/navidad";

// Fijos a propósito: con Math.random() el servidor y el navegador pintarían
// posiciones distintas y React protestaría por la hidratación.
const DESTELLOS = [
  { x: 4, dur: 13, esp: 0.0, tam: 3, op: 0.5 },
  { x: 11, dur: 17, esp: 3.4, tam: 2, op: 0.4 },
  { x: 18, dur: 11, esp: 6.1, tam: 4, op: 0.6 },
  { x: 24, dur: 19, esp: 1.2, tam: 2, op: 0.35 },
  { x: 31, dur: 14, esp: 8.3, tam: 3, op: 0.5 },
  { x: 37, dur: 16, esp: 4.7, tam: 2, op: 0.45 },
  { x: 43, dur: 12, esp: 10.2, tam: 4, op: 0.55 },
  { x: 49, dur: 18, esp: 2.6, tam: 2, op: 0.4 },
  { x: 55, dur: 15, esp: 7.0, tam: 3, op: 0.5 },
  { x: 61, dur: 13, esp: 11.5, tam: 2, op: 0.35 },
  { x: 67, dur: 20, esp: 5.3, tam: 3, op: 0.45 },
  { x: 73, dur: 14, esp: 9.1, tam: 4, op: 0.6 },
  { x: 79, dur: 17, esp: 0.8, tam: 2, op: 0.4 },
  { x: 85, dur: 12, esp: 6.8, tam: 3, op: 0.5 },
  { x: 90, dur: 19, esp: 3.9, tam: 2, op: 0.35 },
  { x: 95, dur: 15, esp: 12.4, tam: 3, op: 0.5 },
  { x: 8, dur: 21, esp: 9.6, tam: 2, op: 0.3 },
  { x: 70, dur: 16, esp: 14.0, tam: 2, op: 0.4 },
];

export default function DestellosNavidad() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (navidadVigente()) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      {DESTELLOS.map((d, i) => (
        <span
          key={i}
          className="lf-destello absolute top-0 rounded-full bg-gold-light"
          style={
            {
              left: `${d.x}%`,
              width: `${d.tam}px`,
              height: `${d.tam}px`,
              // La opacidad la gobierna el keyframe, que la lee de esta
              // variable: ponerla aquí como `opacity` no serviría de nada
              // porque la animación la pisa en cuanto arranca.
              "--lf-destello-op": `${d.op}`,
              boxShadow: `0 0 ${d.tam * 2}px ${d.tam / 2}px rgba(202,187,160,.45)`,
              animationDuration: `${d.dur}s`,
              animationDelay: `-${d.esp}s`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

"use client";

// Guirnalda de luces colgada del borde inferior del header.
//
// Decisiones de forma, por si alguien la retoma el año que viene:
//
//   · Nada de festón colgante ni de rojo y verde. La web es cálida y sobria,
//     y la paleta ya tiene oro. Bombillas pequeñas sobre hilos cortos encima
//     del borde que el header ya tiene: se lee como navidad sin romper nada.
//   · Los hilos alternan de largo. Una guirnalda con todas las bombillas a la
//     misma altura parece un render; así parece colgada a mano.
//   · El parpadeo es un respiro lento y desfasado, no un intermitente. Cada
//     bombilla trae su duración y su retraso para que nunca encajen en patrón.
//   · Debajo de la guirnalda va un velo oscuro que se desvanece, y cada
//     bombilla lleva un anillo negro pegado al vidrio. Sin eso, sobre las
//     zonas claras de la foto del hero las bombillas desaparecían: oro claro
//     contra una pared beige al sol no contrasta con nada. El velo arranca
//     del color del header, así que no se lee como una banda pegada sino
//     como la sombra que proyecta la barra.
//
// Va dentro del header y hereda su posición pegajosa, así que baja con él al
// hacer scroll. `pointer-events-none` para que no se coma ningún clic del menú.

import { useEffect, useState } from "react";
import { navidadVigente } from "@/lib/navidad";

// Valores fijos a propósito: con Math.random() el servidor y el navegador
// pintarían guirnaldas distintas y React protestaría por la hidratación.
const BOMBILLAS = [
  { hilo: 13, dur: 3.1, esp: 0.0, tono: 0 },
  { hilo: 8, dur: 2.6, esp: 0.7, tono: 1 },
  { hilo: 17, dur: 3.8, esp: 1.4, tono: 2 },
  { hilo: 10, dur: 2.9, esp: 0.3, tono: 1 },
  { hilo: 15, dur: 3.4, esp: 1.9, tono: 0 },
  { hilo: 9, dur: 2.4, esp: 0.9, tono: 2 },
  { hilo: 18, dur: 4.1, esp: 0.2, tono: 1 },
  { hilo: 11, dur: 3.0, esp: 1.6, tono: 0 },
  { hilo: 14, dur: 2.7, esp: 0.5, tono: 2 },
  { hilo: 8, dur: 3.6, esp: 2.1, tono: 1 },
  { hilo: 16, dur: 3.2, esp: 1.1, tono: 0 },
  { hilo: 12, dur: 2.5, esp: 0.4, tono: 2 },
  { hilo: 9, dur: 4.0, esp: 1.8, tono: 1 },
  { hilo: 17, dur: 2.8, esp: 0.6, tono: 0 },
  { hilo: 11, dur: 3.5, esp: 1.3, tono: 2 },
  { hilo: 14, dur: 3.0, esp: 2.0, tono: 1 },
  { hilo: 8, dur: 2.6, esp: 0.8, tono: 0 },
  { hilo: 16, dur: 3.9, esp: 1.5, tono: 2 },
  { hilo: 10, dur: 2.9, esp: 0.1, tono: 1 },
  { hilo: 15, dur: 3.3, esp: 1.7, tono: 0 },
  { hilo: 9, dur: 2.4, esp: 1.0, tono: 2 },
  { hilo: 18, dur: 3.7, esp: 0.5, tono: 1 },
  { hilo: 12, dur: 3.1, esp: 2.2, tono: 0 },
  { hilo: 13, dur: 2.7, esp: 1.2, tono: 2 },
];

// Oro de la marca, oro claro y un blanco cálido. Sin rojos: desentonan con la
// madera y el beige de las fotos.
const TONOS = ["#b0a080", "#cabba0", "#f0e3c8"];

export default function LucesNavidad() {
  const [visible, setVisible] = useState(false);

  // La vigencia se mira en el navegador, no al generar la página: las páginas
  // se sirven cacheadas y una comprobación en el servidor dejaría la guirnalda
  // encendida en enero hasta que algo forzara a regenerarlas.
  useEffect(() => {
    if (navidadVigente()) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-full h-10 overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, rgba(13,13,13,.62) 0%, rgba(13,13,13,.34) 40%, rgba(13,13,13,.10) 72%, rgba(13,13,13,0) 100%)",
      }}
    >
      <div className="mx-auto flex h-full max-w-site items-start justify-between px-3 md:px-5">
        {BOMBILLAS.map((b, i) => (
          <span key={i} className="flex flex-col items-center">
            {/* El hilo */}
            <span
              className="w-px bg-white/35"
              style={{ height: `${b.hilo}px` }}
            />
            {/* La bombilla */}
            <span
              className="lf-luz block h-[5px] w-[5px] rounded-full"
              style={{
                background: TONOS[b.tono],
                boxShadow: `0 0 0 0.8px rgba(0,0,0,.5), 0 0 6px 1.5px ${TONOS[b.tono]}e6, 0 0 16px 4px ${TONOS[b.tono]}59`,
                animationDuration: `${b.dur}s`,
                animationDelay: `${b.esp}s`,
              }}
            />
          </span>
        ))}
      </div>
    </div>
  );
}

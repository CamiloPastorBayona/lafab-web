// Decoración de Navidad: luces en el header, destellos sobre la portada y un
// saludo en el pie.
//
// Es decoración, no campaña. No promete entregas ni empuja a comprar: la
// agenda del taller ya está en enero y un adorno navideño que insinúe "llega
// para el 24" sería mentir en la cara del cliente. Ese plazo lo sigue diciendo
// la franja de temporada, que manda sobre esto.
//
// Para apagarlo basta con poner `activa: false`, o dejar que pase la fecha de
// `hasta`: se apaga solo el 31 de diciembre a la medianoche de Medellín.
//
// El desfase de Colombia (-05:00) va escrito a mano, igual que en la campaña y
// en la temporada: sin él, la fecha se interpreta en UTC y la decoración se
// apagaría a las 7 de la tarde del 31.

export const NAVIDAD = {
  activa: true,

  hasta: "2026-12-31T23:59:59-05:00",

  // Pie de página. Habla de la casa, que es lo que sale del taller, en vez de
  // felicitar en nombre de la empresa: "de parte del equipo" lo dice todo el
  // mundo y no dice nada.
  saludo: "Feliz Navidad. Que esta época tu casa se sienta más tuya.",
} as const;

export const NAVIDAD_FIN_MS = Date.parse(NAVIDAD.hasta);

export function navidadVigente(ahora: number = Date.now()): boolean {
  return NAVIDAD.activa && ahora <= NAVIDAD_FIN_MS;
}

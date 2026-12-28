/* ==========================================================================
   SEÑALES ANIMADAS
   Formas dibujadas para las ilustraciones: no son datos reales.
   ========================================================================== */

const SEGUNDOS_POR_RESPIRACION = 2.2;
const SEGUNDOS_POR_LATIDO = .48;

/** Valor de la respiración (-1 a 1) en el segundo s */
export const respiracion = s => Math.sin(s * Math.PI * 2 / SEGUNDOS_POR_RESPIRACION);

/** Valor del ritmo cardíaco en el segundo s */
export const corazon = s => {
  const fase = ((s + 100) % SEGUNDOS_POR_LATIDO) / SEGUNDOS_POR_LATIDO;
  const golpe = Math.exp(-(((fase - .25) / .09) ** 2)) + .32 * Math.exp(-(((fase - .55) / .1) ** 2));
  return golpe * 1.8 - .8;
};

/**
 * Trazo (atributo `d` de un <path>) de una señal que avanza hacia la izquierda.
 * ventana: segundos que se ven a la vez
 */
export function trazo(senal, segundo, { ventana, x, ancho, y, alto, puntos }) {
  let d = '';
  for (let n = 0; n <= puntos; n++) {
    const valor = senal(segundo - (1 - n / puntos) * ventana);
    d += `${n ? 'L' : 'M'}${(x + n / puntos * ancho).toFixed(1)} ${(y - valor * alto).toFixed(1)}`;
  }
  return d;
}

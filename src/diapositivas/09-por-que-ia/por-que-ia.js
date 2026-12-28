/* ==========================================================================
   POR QUÉ IA (guion: escena 6)
   Izquierda: las alarmas de un bebé en un día, una raya por cada alarma.
   Derecha: la misma señal vista de dos formas. Una alarma por umbral avisa cada
   vez que la línea sale del rango; Danta también mira la cámara y solo avisa
   si el bebé no se estaba moviendo.

   La señal es una SIMULACIÓN: el modelo todavía no está entrenado. No quitar
   ese rótulo mientras siga siendo así.
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import './por-que-ia.css';

const { porId, todos, sinMovimiento } = Danta;

/* ---------- Lo que se puede cambiar ---------- */
const ALARMAS_AL_DIA = 136;          // fuente: 'alarmas' (mediana por bebé en una unidad de cuidado intensivo)
const MINUTOS_ENTRE_ALARMAS = Math.round(24 * 60 / ALARMAS_AL_DIA);

// Cuándo empieza y cuánto dura cada parte de la animación, en segundos
const RELOJ = { empieza: .5, dura: 2.5 };
const UMBRAL = { empieza: 3.5, dura: 2.5 };
const DANTA = { empieza: 7, dura: 2.5 };
const FINAL = DANTA.empieza + DANTA.dura;

// Lo que pasa en la señal simulada. x va de 0 a 560
const EVENTOS = [
  { x: 60, tipo: 'movimiento', alto: -52 },
  { x: 158, tipo: 'movimiento', alto: -46 },
  { x: 256, tipo: 'movimiento', alto: 46 },
  { x: 378, tipo: 'real' },
  { x: 500, tipo: 'movimiento', alto: -50 }
];

/* ---------- Señal ---------- */
const ANCHO = 560, ALTO = 152, CENTRO = 60;
const RANGO = { arriba: 34, abajo: 87 };

/** Un movimiento es un salto corto; un cambio real es una caída que se sostiene */
function altura(x) {
  let y = CENTRO + 5 * Math.sin(x / 9) + 3 * Math.sin(x / 4.3);
  for (const e of EVENTOS) {
    const d = x - e.x;
    if (e.tipo === 'movimiento') y += e.alto * Math.exp(-(d * d) / 60) * (1 + .25 * Math.sin(x * 1.3));
    else y += 42 / (1 + Math.exp(-(d + 32) / 6)) / (1 + Math.exp((d - 38) / 6));
  }
  return y;
}
const LINEA = 'M' + Array.from({ length: ANCHO / 2 + 1 }, (_, n) => `${n * 2} ${altura(n * 2).toFixed(1)}`).join('L');

const campana = x => `<path class="aviso" transform="translate(${x - 196} 94)" d="M196 16q14 2 14 20l6 12h-40l6-12q0-18 14-20zM189 51h14q-2 7-7 7t-7-7z"/>`;
const movimiento = x => `<g class="aviso movio"><rect x="${x - 30}" y="2" width="60" height="106" rx="6"/><text x="${x}" y="138">Se movió</text></g>`;

const senal = (id, conCamara) => `
  <svg viewBox="0 0 ${ANCHO} ${ALTO}" aria-hidden="true">
    <clipPath id="recorte-${id}"><rect width="${ANCHO}" height="${ALTO}"/></clipPath>
    <rect class="rango" y="${RANGO.arriba}" width="${ANCHO}" height="${RANGO.abajo - RANGO.arriba}"/>
    ${EVENTOS.map(e => conCamara && e.tipo === 'movimiento' ? movimiento(e.x) : campana(e.x)).join('')}
    <path class="linea" clip-path="url(#recorte-${id})" d="${LINEA}"/>
  </svg>`;

const fila = (id, nombre, nota, conCamara) => `
  <button class="fila-senal" id="${id}" aria-label="${nombre}: ${conCamara ? 'un aviso' : `${EVENTOS.length} avisos`}. Tocar para repetir">
    <span class="titulo-senal"><b>${nombre}</b><span>${nota}</span></span>
    <span class="cuenta"><b>0</b> <span>avisos</span></span>
    ${senal(id, conCamara)}
  </button>`;

/* ---------- Reloj de 24 horas ---------- */
const rayas = Array.from({ length: ALARMAS_AL_DIA }, (_, n) =>
  `<path d="M0 -118V-92" transform="rotate(${(n * 360 / ALARMAS_AL_DIA).toFixed(2)})"/>`).join('');

/* ---------- Dibujar un instante: avance va de 0 a 1 ---------- */
const entre0y1 = n => Math.max(0, Math.min(1, n));

function dibujarReloj(avance) {
  const suenan = Math.round(avance * ALARMAS_AL_DIA);
  todos('#dia path').forEach((r, n) => r.classList.toggle('suena', n < suenan));
  porId('cuantas').textContent = suenan;
}

function dibujarFila(id, avance) {
  const x = avance * ANCHO, boton = porId(id);
  porId(`recorte-${id}`).firstElementChild.setAttribute('width', x);

  // El aviso sale justo después de que la señal pasa por ahí
  let avisos = 0;
  todos('.aviso', boton).forEach((aviso, n) => {
    const visible = x > EVENTOS[n].x + 14;
    aviso.classList.toggle('visible', visible);
    if (visible && !aviso.classList.contains('movio')) avisos++;
  });
  boton.querySelector('.cuenta b').textContent = avisos;
  boton.querySelector('.cuenta span').textContent = avisos === 1 ? 'aviso' : 'avisos';
}

let cuadro = 0;
/** Reproduce desde un segundo de la animación */
function reproducir(desde) {
  cancelAnimationFrame(cuadro);
  const inicio = performance.now() - desde * 1000;
  const paso = ahora => {
    const s = (ahora - inicio) / 1000;
    const avance = parte => entre0y1((s - parte.empieza) / parte.dura);
    dibujarReloj(avance(RELOJ));
    dibujarFila('con-umbral', avance(UMBRAL));
    dibujarFila('con-danta', avance(DANTA));
    if (s < FINAL) cuadro = requestAnimationFrame(paso);
  };
  paso(performance.now());
}

export default {
  id: 'por-que-ia',
  nombre: 'Por qué IA',
  fondo: 'azul',
  fuente: 'alarmas',

  html: `
    <h2>Cada bebé hace sonar ${ALARMAS_AL_DIA} alarmas al día. La IA ayudará a encontrar la que importa</h2>

    <div class="alarmas">
      <figure>
        <svg viewBox="-122 -122 244 244" role="img" aria-label="${ALARMAS_AL_DIA} alarmas repartidas en 24 horas">
          <g id="dia">${rayas}</g>
          <text id="cuantas" y="14">${ALARMAS_AL_DIA}</text>
          <text class="unidad" y="42">en 24 horas</text>
        </svg>
        <figcaption>Una cada ${MINUTOS_ENTRE_ALARMAS} minutos en cuidado intensivo</figcaption>
      </figure>

      <div class="comparacion">
        ${fila('con-umbral', 'Alarma por umbral', 'Solo mira la señal', false)}
        ${fila('con-danta', 'Con Danta', 'Mira la señal y la cámara', true)}
        <p class="nota-senal"><span class="muestra-rango">Rango normal</span><span class="rotulo">Simulación: modelo sin entrenar</span></p>
      </div>
    </div>
  `,

  iniciar() {
    porId('con-umbral').onclick = () => { if (!sinMovimiento) reproducir(UMBRAL.empieza); };
    porId('con-danta').onclick = () => { if (!sinMovimiento) reproducir(DANTA.empieza); };
    reproducir(FINAL);
  },
  alEntrar() { reproducir(sinMovimiento ? FINAL : 0); },
  alSalir() { cancelAnimationFrame(cuadro); }
};

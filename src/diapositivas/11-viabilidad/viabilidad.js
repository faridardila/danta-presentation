/* ==========================================================================
   VIABILIDAD (guion: escena 7)
   Izquierda: ingresos y gastos de cada mes según los dispositivos suscritos, con
   el punto donde se igualan. Derecha: el precio con su margen, y cómo baja el
   costo de operar al crecer. Las demás cifras están en "Ver todas las cifras".

   Todo se calcula con las cifras de abajo: si cambian en el guion, se cambian
   aquí y la gráfica, el título y la tabla se ajustan solos.
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import './viabilidad.css';

const { porId, decimal, sinMovimiento } = Danta;

/* ---------- Cifras del guion, en pesos ---------- */
const PRECIO = 4_500_000;
const ARRIENDO_MENSUAL = 400_000;
const SUSCRIPCION_MENSUAL = 180_000;
const COSTO_DE_FABRICAR = [1_350_000, 2_680_000];   // mínimo y máximo
const FABRICAR_50 = 108_100_000;
const GASTOS_FIJOS_MENSUALES = 5_000_000;
const NUBE_MENSUAL = 35_000;                        // por dispositivo
const ESCALA = [5, 50];
const LUGARES_INTERMEDIO = 334;                     // fuente: 'camas'

/* ---------- Cuentas ---------- */
const ingresos = n => n * SUSCRIPCION_MENSUAL;
const gastos = n => GASTOS_FIJOS_MENSUALES + n * NUBE_MENSUAL;
const operarAlAno = n => gastos(n) * 12 / n;
const EQUILIBRIO = Math.ceil(GASTOS_FIJOS_MENSUALES / (SUSCRIPCION_MENSUAL - NUBE_MENSUAL));
const margen = Math.round((1 - FABRICAR_50 / 50 / PRECIO) * 100);
const unoDeCada = Math.round(LUGARES_INTERMEDIO / EQUILIBRIO);

const millones = pesos => decimal(+(pesos / 1e6).toFixed(2));
const corto = pesos => decimal((pesos / 1e6).toFixed(1));
const miles = pesos => pesos.toLocaleString('es-CO');

/* ---------- Gráfica: lienzo de 640 x 372 ---------- */
const MAXIMO_X = 50, MAXIMO_Y = 9_000_000;
const x = n => 62 + n / MAXIMO_X * 560;
const y = pesos => 318 - pesos / MAXIMO_Y * 290;
const punto = (n, pesos) => `${x(n).toFixed(1)} ${y(pesos).toFixed(1)}`;
const cruce = GASTOS_FIJOS_MENSUALES / (SUSCRIPCION_MENSUAL - NUBE_MENSUAL);

const grafica = `
  <svg class="equilibrio" viewBox="0 0 640 372" role="img" aria-label="Los ingresos por suscripción igualan a los gastos con ${EQUILIBRIO} dispositivos">
    ${[0, 3, 6, 9].map(m => `<path class="guia" d="M${x(0)} ${y(m * 1e6)}H${x(MAXIMO_X)}"/><text class="eje" x="${x(0) - 12}" y="${y(m * 1e6) + 6}" text-anchor="end">${m ? `$${m} M` : '0'}</text>`).join('')}
    ${[10, 20, 30, 40, 50].map(n => `<text class="eje" x="${x(n)}" y="342" text-anchor="middle">${n}</text>`).join('')}
    <text class="eje" x="${x(25)}" y="367" text-anchor="middle">Dispositivos suscritos</text>

    <path class="ganancia" d="M${punto(cruce, ingresos(cruce))}L${punto(MAXIMO_X, ingresos(MAXIMO_X))}L${punto(MAXIMO_X, gastos(MAXIMO_X))}Z"/>
    <path class="linea-gastos" pathLength="1" d="M${punto(0, gastos(0))}L${punto(MAXIMO_X, gastos(MAXIMO_X))}"/>
    <path class="linea-ingresos" pathLength="1" d="M${punto(0, 0)}L${punto(MAXIMO_X, ingresos(MAXIMO_X))}"/>
    <text class="nombre-linea" x="${x(1)}" y="${y(gastos(0)) + 28}">Gastos del mes</text>
    <text class="nombre-linea" x="${x(EQUILIBRIO) - 14}" y="${y(900_000)}" text-anchor="end">Ingresos por suscripción</text>

    <g class="cruce">
      <path d="M${x(EQUILIBRIO)} ${y(gastos(EQUILIBRIO))}V${y(0)}"/>
      <circle cx="${x(EQUILIBRIO)}" cy="${y(gastos(EQUILIBRIO))}" r="10"/>
      <text x="${x(EQUILIBRIO)}" y="${y(gastos(EQUILIBRIO)) - 22}" text-anchor="middle">${EQUILIBRIO}</text>
    </g>
  </svg>`;

/* ---------- Barras de la derecha ---------- */
const barraEscala = n => `
  <div class="escala"><span>Con ${n}</span><div><i style="width: ${operarAlAno(n) / operarAlAno(ESCALA[0]) * 100}%"></i></div><b>$${corto(operarAlAno(n))} M</b></div>`;

/* ---------- Tabla con todas las cifras ---------- */
const CIFRAS = [
  ['Venta de cada dispositivo', `$${millones(PRECIO)} millones`],
  ['O en arriendo', `$${miles(ARRIENDO_MENSUAL)} al mes`],
  ['Suscripción: plataforma, IA y alertas', `$${miles(SUSCRIPCION_MENSUAL)} al mes`],
  ['Fabricar cada dispositivo', `Entre $${millones(COSTO_DE_FABRICAR[0])} y $${millones(COSTO_DE_FABRICAR[1])} millones`],
  ['Margen bruto en la venta', `${margen} %`],
  ['Gastos fijos', `$${millones(GASTOS_FIJOS_MENSUALES)} millones al mes`],
  ['Nube e IA por dispositivo', `$${miles(NUBE_MENSUAL)} al mes`],
  ['Punto de equilibrio', `${EQUILIBRIO} suscritos, $${millones(ingresos(EQUILIBRIO))} millones al mes`],
  ['Fabricar 50 dispositivos', `$${millones(FABRICAR_50)} millones`]
];

export default {
  id: 'viabilidad',
  nombre: 'Viabilidad',
  fondo: 'claro',

  html: `
    <h2>Con ${EQUILIBRIO} dispositivos suscritos, Danta cubre sus gastos</h2>
    <p class="entrada">Es cerca de uno de cada ${unoDeCada === 10 ? 'diez' : unoDeCada} lugares de cuidado intermedio en Bogotá</p>

    <div class="viabilidad" id="graficas-viabilidad">
      ${grafica}
      <div class="negocio">
        <section>
          <h3>Cada dispositivo</h3>
          <p class="precio"><b>$${millones(PRECIO)} millones</b> + $${miles(SUSCRIPCION_MENSUAL)} al mes</p>
          <div class="reparto"><span style="width: ${100 - margen}%">Fabricarlo</span><span style="width: ${margen}%">Margen ${margen} %</span></div>
        </section>
        <section>
          <h3>Operar cada uno cuesta, al año</h3>
          ${ESCALA.map(barraEscala).join('')}
        </section>
      </div>
    </div>
    <table id="cifras-viabilidad" hidden><tbody>${CIFRAS.map(([que, cuanto]) => `<tr><td>${que}</td><td><b>${cuanto}</b></td></tr>`).join('')}</tbody></table>

    <div class="pie-viabilidad"><button class="boton" id="ver-cifras">Ver todas las cifras</button><span class="letra-pequena">Proyección del equipo, en pesos colombianos</span></div>
  `,

  iniciar() {
    porId('ver-cifras').onclick = () => {
      const verCifras = porId('cifras-viabilidad').hidden;
      porId('cifras-viabilidad').hidden = !verCifras;
      porId('graficas-viabilidad').hidden = verCifras;
      porId('ver-cifras').textContent = verCifras ? 'Ver las gráficas' : 'Ver todas las cifras';
      Danta.ajustarTamano();
    };
  },
  // Las líneas se dibujan cada vez que se entra
  alEntrar(seccion) { if (!sinMovimiento) seccion.classList.add('dibujar'); },
  alSalir(seccion) { seccion.classList.remove('dibujar'); }
};

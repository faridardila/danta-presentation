/* ==========================================================================
   TERRITORIOS (guion: escena 4, "después de Bogotá, queremos llegar a donde
   más falta personal"). Es una diapositiva de paso: se entiende sin explicarla.

   Se marca Bogotá y luego, uno por uno, los departamentos sin cuidado
   intensivo neonatal.
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import { SIN_UCI_NEONATAL, RESTO } from './mapa.js';
import './territorios.css';

const { todos, decimal, sinMovimiento } = Danta;

/* ---------- Datos ---------- */
// Médicos por cada 10.000 habitantes, 2023 (fuente: 'medicos-territorio')
const MEDICOS = [
  { lugar: 'Colombia', cantidad: 25.4 },
  { lugar: 'Chocó', cantidad: 5.6, falta: true }
];
const NUMEROS = ['Cero', 'Un', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho'];

// Dónde va cada nombre en el mapa. El de Chocó queda por fuera, sobre el mar
const ROTULOS = {
  'Amazonas': [412, 596], 'Chocó': [128, 268], 'Guainía': [532, 408],
  'Guaviare': [388, 450], 'Vaupés': [449, 500], 'Vichada': [518, 330]
};
const BOGOTA = [306, 336];

const mayor = Math.max(...MEDICOS.map(m => m.cantidad));
let turnos = [];
const cancelar = () => { turnos.forEach(clearTimeout); turnos = []; };
const encender = cuantos => ['.sin-uci', '.nombre-uci'].forEach(grupo => todos(grupo).forEach((d, n) => d.classList.toggle('visible', n < cuantos)));

export default {
  id: 'territorios',
  nombre: 'Territorios',
  fondo: 'azul',
  fuente: ['uci-neonatal', 'medicos-territorio'],

  html: `
    <div class="territorios">
      <div>
        <h2>Empezamos en Bogotá. Queremos llegar a donde más falta</h2>
        <p class="sin-cobertura"><b>${NUMEROS[SIN_UCI_NEONATAL.length]} departamentos</b> no tienen cuidado intensivo para recién nacidos</p>
        <p class="nombres">${SIN_UCI_NEONATAL.map(d => d.nombre).join(', ')}</p>
        <div class="medicos">
          <p>Médicos por cada 10.000 habitantes</p>
          ${MEDICOS.map(m => `<div class="${m.falta ? 'falta-medicos' : ''}"><span>${m.lugar}</span><i style="width: ${m.cantidad / mayor * 100}%"></i><b>${decimal(m.cantidad)}</b></div>`).join('')}
        </div>
      </div>
      <svg class="mapa" viewBox="0 0 613 694" role="img" aria-label="Mapa de Colombia con Bogotá y los departamentos sin cuidado intensivo neonatal: ${SIN_UCI_NEONATAL.map(d => d.nombre).join(', ')}">
        <path class="resto" d="${RESTO}"/>
        ${SIN_UCI_NEONATAL.map(d => `<path class="sin-uci" d="${d.forma}"/>`).join('')}
        ${SIN_UCI_NEONATAL.map(d => `<text class="nombre-uci" x="${ROTULOS[d.nombre][0]}" y="${ROTULOS[d.nombre][1]}"${d.nombre === 'Chocó' ? ' fill="#fff"' : ' fill="#06222c"'}>${d.nombre}</text>`).join('')}
        <g class="bogota" transform="translate(${BOGOTA})"><circle class="pulso" r="12"/><circle r="9"/><text x="0" y="-20">Bogotá</text></g>
      </svg>
    </div>
  `,

  alEntrar() {
    if (sinMovimiento) return encender(SIN_UCI_NEONATAL.length);
    encender(0);
    SIN_UCI_NEONATAL.forEach((_, n) => turnos.push(setTimeout(encender, 1500 + n * 350, n + 1)));
  },
  alSalir: cancelar
};

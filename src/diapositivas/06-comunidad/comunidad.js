/* ==========================================================================
   COMUNIDAD (guion: escena 4, "¿Qué gana esta comunidad?")
   La enfermera, el bebé y la familia. Se resaltan uno por uno y al final
   aparece la HOMI, donde se quiere validar.

   HOMI: decir solo lo que ya existe, un contacto interesado. No es un convenio
   ni una validación aprobada. Si no hay permiso para nombrarla, dejar HOMI en ''.
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import { dibujos } from '../../js/dibujos.js';
import './comunidad.css';

const { porId, todos, sinMovimiento } = Danta;

/* ---------- Lo que se puede cambiar ---------- */
const SEGUNDOS_POR_PERSONA = 3;
const HOMI = 'Para validarlo, tenemos un contacto interesado en la <b>HOMI</b>, el hospital pediátrico de Bogotá';

const COMUNIDAD = [
  { quien: 'La enfermera', gana: 'Sabrá qué bebé la necesita primero', dibujo: 'enfermera' },
  { quien: 'El bebé', gana: 'Descansará sin que lo toquen para medirlo', dibujo: 'bebe' },
  { quien: 'La familia', gana: 'Sabrá que alguien está pendiente, incluso a las 3:17', dibujo: 'familia' }
];

/* ---------- Dibujos ---------- */
const DIBUJOS = {
  enfermera: '<svg viewBox="0 8 80 158"><use href="#enfermera" width="80" height="165"/></svg>',
  bebe: `<svg viewBox="10 30 440 470">${dibujos.cuna}</svg>`,
  familia: '<svg viewBox="0 8 140 158"><use href="#familia" width="140" height="165"/></svg>'
};

const persona = p => `
  <div class="gana">
    <div class="figura" aria-hidden="true">${DIBUJOS[p.dibujo]}</div>
    <h3>${p.quien}</h3>
    <p>${p.gana}</p>
  </div>`;

/** Resalta a uno. Con null se ven los tres y la HOMI */
function resaltar(numero) {
  porId('gana-comunidad').classList.toggle('con-turno', numero !== null);
  todos('.gana').forEach((g, n) => g.classList.toggle('turno', n === numero));
  porId('homi')?.classList.toggle('visible', numero === null);
}

let turnos = [];
const cancelar = () => { turnos.forEach(clearTimeout); turnos = []; };

export default {
  id: 'comunidad',
  nombre: 'Comunidad',
  fondo: 'azul',

  html: `
    <h2>Danta ayudará a quien cuida, <br class="solo-ancho">a quien duerme y a quien espera</h2>
    <div class="ganan" id="gana-comunidad">${COMUNIDAD.map(persona).join('')}</div>
    ${HOMI && `<p id="homi">${HOMI}</p>`}
  `,

  alEntrar() {
    if (sinMovimiento) return resaltar(null);
    const turno = SEGUNDOS_POR_PERSONA * 1000;
    resaltar(0);
    for (let n = 1; n < COMUNIDAD.length; n++) turnos.push(setTimeout(resaltar, n * turno, n));
    turnos.push(setTimeout(resaltar, COMUNIDAD.length * turno, null));
  },
  alSalir: cancelar
};

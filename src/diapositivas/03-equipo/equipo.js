/* ==========================================================================
   EQUIPO (guion: escena 2)
   Cada integrante con su foto y la parte de Danta que construye. Al entrar se
   resaltan uno por uno, para acompañar a quien los presenta, y al final quedan
   los cuatro. También se puede tocar a una persona para resaltarla.

   Las fotos van en public/img/equipo/ (ver LEEME.txt de esa carpeta).
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import { dibujos } from '../../js/dibujos.js';
import './equipo.css';

const { porId, todos, sinMovimiento } = Danta;

/* ---------- Lo que se puede cambiar ---------- */
const SEGUNDOS_POR_PERSONA = 3;

// En el orden en que viaja la información. Danta es un accesorio: no se fabrica la cuna
const EQUIPO = [
  { nombre: 'Daniel Vargas', parte: 'El dispositivo', carrera: 'Diseño Industrial e Ingeniería Electrónica', foto: 'img/equipo/daniel.jpg', dibujo: 'dispositivo' },
  { nombre: 'Diego Ruiz', parte: 'El sensor', carrera: 'Ingeniería Eléctrica', foto: 'img/equipo/diego.jpg', dibujo: 'sensor' },
  { nombre: 'Oscar Gutiérrez', parte: 'La inteligencia artificial', carrera: 'Ingeniería de Sistemas y Computación', foto: 'img/equipo/oscar.jpg', dibujo: 'ia' },
  { nombre: 'Farid Ardila', parte: 'La plataforma', carrera: 'Ingeniería de Sistemas y Computación', foto: 'img/equipo/farid.jpg', dibujo: 'plataforma' }
];

/* ---------- Dibujo de cada parte ---------- */
const tarjetas = [0, 1, 2, 3, 4, 5].map(n =>
  `<rect x="${31 + n % 3 * 47}" y="${39 + (n > 2 ? 35 : 0)}" width="42" height="30" rx="3" fill="${n === 4 ? 'var(--acento)' : '#cfe6ee'}"/>`).join('');

const DIBUJOS = {
  // Prensa, brazo, caja y cabezal, sobre el borde de una cuna
  dispositivo: `<svg viewBox="150 40 330 262"><rect x="150" y="199" width="280" height="12" rx="6" fill="#4fa9c6"/>${dibujos.accesorio}</svg>`,

  // El cabezal sobre el bebé, visto de cerca dentro de un círculo
  sensor: `<svg viewBox="125 5 230 230">
    <clipPath id="lente"><circle cx="240" cy="120" r="108"/></clipPath>
    <circle cx="240" cy="120" r="108" fill="var(--noche)"/>
    <g clip-path="url(#lente)">${dibujos.cuna}</g>
    <circle cx="240" cy="120" r="108" fill="none" stroke="#fff" stroke-width="8"/>
  </svg>`,

  // Dos señales entran al modelo y sale un solo aviso
  ia: `<svg viewBox="0 46 200 108">
    <g fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M4 66q9-26 18 0t18 0 18 0" stroke="#8fd3ea"/>
      <path d="M4 134h12l6-20 8 34 6-14h22" stroke="#fff"/>
      <path d="M142 100h30" stroke="var(--acento)" stroke-dasharray="1 11"/>
    </g>
    <circle cx="100" cy="100" r="43" fill="var(--noche)" stroke="#fff" stroke-width="5"/>
    <g fill="none" stroke="#8fd3ea" stroke-width="3"><path d="M82 80L100 100 82 120M82 80L100 70 118 88M82 120L100 130 118 112M100 100L118 88M100 100L118 112M100 70V130"/></g>
    <g fill="#fff"><circle cx="82" cy="80" r="6"/><circle cx="82" cy="120" r="6"/><circle cx="100" cy="70" r="6"/><circle cx="100" cy="100" r="7"/><circle cx="100" cy="130" r="6"/><circle cx="118" cy="88" r="6"/><circle cx="118" cy="112" r="6"/></g>
    <circle cx="184" cy="100" r="11" fill="var(--acento)"/>
  </svg>`,

  plataforma: `<svg viewBox="0 0 200 160">
    <rect x="16" y="8" width="168" height="112" rx="9" fill="var(--noche)"/>
    <rect x="23" y="15" width="154" height="98" rx="3" fill="#fff"/>
    <rect x="23" y="15" width="154" height="17" rx="3" fill="#12708f"/>
    ${tarjetas}
    <path d="M4 120H196V127Q196 135 188 135H12Q4 135 4 127Z" fill="#fff"/><path d="M4 128H196Q195 135 188 135H12Q5 135 4 128Z" fill="#c4dfe9"/>
  </svg>`
};

/* ---------- Tarjeta de cada persona ---------- */
const persona = p => `
  <button class="persona">
    <span class="foto">
      <svg viewBox="0 0 80 100" aria-hidden="true"><circle cx="40" cy="42" r="15"/><path d="M10 100Q12 66 40 66T70 100Z"/></svg>
      <img src="${p.foto}" alt="Foto de ${p.nombre}" hidden>
    </span>
    <span class="datos">
      <b>${p.nombre}</b>
      <span>${p.carrera}</span>
    </span>
    <span class="dibujo" aria-hidden="true">${DIBUJOS[p.dibujo]}</span>
    <strong>${p.parte}</strong>
  </button>`;

/* ---------- Resaltar a una persona. Con null se ven los cuatro ---------- */
function resaltar(numero) {
  porId('personas').classList.toggle('con-turno', numero !== null);
  todos('.persona').forEach((p, n) => p.classList.toggle('turno', n === numero));
}

let turnos = [];
const cancelar = () => { turnos.forEach(clearTimeout); turnos = []; };

export default {
  id: 'equipo',
  nombre: 'Equipo',
  fondo: 'azul',

  html: `
    <h2>Cada uno construye una parte de Danta</h2>
    <div class="personas" id="personas">${EQUIPO.map(persona).join('')}</div>
  `,

  iniciar() {
    // La foto aparece solo si el archivo existe; si no, queda el espacio reservado
    todos('.persona img').forEach(foto => {
      const mostrar = () => { foto.hidden = !foto.naturalWidth; };
      foto.complete ? mostrar() : foto.addEventListener('load', mostrar);
    });

    todos('.persona').forEach((boton, n) => boton.onclick = () => {
      cancelar();
      resaltar(boton.classList.contains('turno') ? null : n);
    });
  },
  alEntrar() {
    resaltar(null);
    if (sinMovimiento) return;
    const inicio = 1800, turno = SEGUNDOS_POR_PERSONA * 1000;
    EQUIPO.forEach((_, n) => turnos.push(setTimeout(resaltar, inicio + n * turno, n)));
    turnos.push(setTimeout(resaltar, inicio + EQUIPO.length * turno, null));
  },
  alSalir: cancelar
};

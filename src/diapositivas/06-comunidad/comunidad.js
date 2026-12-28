/* ==========================================================================
   COMUNIDAD (guion: escena 4, "¿Qué gana esta comunidad?")
   La enfermera, el bebé y la familia, y al lado la HOMI, donde se quiere
   validar. Todo se ve desde el principio.

   HOMI: decir solo lo que ya existe, un contacto interesado. No es un convenio
   ni una validación aprobada. Si no hay permiso para nombrarla: const HOMI = null
   ========================================================================== */
import { dibujos } from '../../js/dibujos.js';
import './comunidad.css';

/* ---------- Lo que se puede cambiar ---------- */
const HOMI = {
  nombre: 'HOMI',
  texto: 'Hospital pediátrico de Bogotá. Allí tenemos un contacto interesado en ayudarnos a validar Danta',
  foto: 'img/comunidad/homi.jpg'
};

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

export default {
  id: 'comunidad',
  nombre: 'Comunidad',
  fondo: 'azul',

  html: `
    <h2>Danta ayudará a quien cuida, <br class="solo-ancho">a quien duerme y a quien espera</h2>
    <div class="comunidad${HOMI ? ' con-homi' : ''}">
      <div class="ganan">${COMUNIDAD.map(persona).join('')}</div>
      ${HOMI ? `
      <figure class="homi">
        <img src="${HOMI.foto}" alt="Edificio de la HOMI en Bogotá">
        <figcaption><b>${HOMI.nombre}</b>${HOMI.texto}</figcaption>
      </figure>` : ''}
    </div>
  `
};

/* ==========================================================================
   CIERRE (guion: última escena, invitación al jurado)
   Volvemos a la sala de las 3:17, ahora con la luz encendida: la enfermera ya
   está al lado del bebé. El título repite la forma de "Somos danta".
   ========================================================================== */
import { dibujos } from '../../js/dibujos.js';
import './cierre.css';

export default {
  id: 'cierre',
  nombre: 'Cierre',
  fondo: 'sala',
  ajustar: false,

  html: `
    <div class="invitacion">
      <h2><span>Apuesten por</span> <span class="danta-junto"><svg class="logo" aria-hidden="true"><use href="#danta-logo"/></svg> <svg class="nombre" role="img" aria-label="danta"><use href="#danta-palabra"/></svg></span></h2>
      <p>No queremos sustituir a quien cuida. Queremos darle mejores herramientas para cuidar</p>
    </div>
    <svg class="escena-final" viewBox="0 0 660 500" preserveAspectRatio="xMidYMax" role="img" aria-label="La enfermera está al lado de la cuna, donde el bebé duerme con el accesorio de Danta puesto">
      <ellipse cx="104" cy="486" rx="78" ry="9" fill="#063c4f"/>
      <use href="#enfermera" width="208" height="429" y="60"/>
      <g transform="translate(190 0)">${dibujos.cuna}</g>
    </svg>
  `
};

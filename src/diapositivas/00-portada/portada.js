/* ==========================================================================
   PORTADA (guion: escena 1, "Son las 3:17 de la madrugada...")
   La sala a oscuras y el reloj en grande. Es lo que se ve mientras el equipo
   entra. Al avanzar, el reloj vuelve a su lugar en la pared.
   El reloj hace parte de la sala: está en index.html y css/estructura.css.
   ========================================================================== */
import './portada.css';

export default {
  id: 'inicio',
  nombre: 'Inicio',
  fondo: 'noche',
  ajustar: false,

  html: `
    <h1>3:17 a. m.</h1>
  `
};

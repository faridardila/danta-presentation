/* ==========================================================================
   CÓMO FUNCIONA (guion: escena 3, Producto)
   Animación de la sala de neonatos con todo el sistema trabajando.

   FALTA LA ANIMACIÓN. El formato no está decidido.
   Por ahora está listo para un video: si existe public/video/sala.mp4, aparece
   solo. Para otro formato, se cambia aquí.

   El video empieza desde el principio cada vez que se entra a la diapositiva,
   se reproduce una sola vez y queda en el último cuadro.
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import { existe, crearVideo, nota } from '../../js/archivos.js';
import './como-funciona.css';

const { porId, sinMovimiento } = Danta;
const VIDEO = 'video/sala.mp4';

let video = null, visible = false;

function reproducir() {
  if (!video) return;
  video.currentTime = 0;
  if (sinMovimiento) video.controls = true;
  else video.play().catch(() => { video.controls = true; });
}

export default {
  id: 'como-funciona',
  nombre: 'Cómo funciona',
  fondo: 'azul',
  ajustar: false,      // el video ocupa todo el espacio libre

  html: `
    <h2>Una cuna inteligente conectada a una plataforma</h2>
    <div id="sala-animada">${nota('Falta la animación de la sala') || '<span class="rotulo">Animación en preparación</span>'}</div>
  `,

  async iniciar() {
    if (!await existe(VIDEO)) return;
    video = crearVideo(VIDEO, { repetir: false });
    video.setAttribute('aria-label', 'Animación de la sala de neonatos con Danta funcionando');
    porId('sala-animada').replaceChildren(video);
    if (visible) reproducir();
  },
  alEntrar() { visible = true; reproducir(); },
  alSalir() { visible = false; video?.pause(); }
};

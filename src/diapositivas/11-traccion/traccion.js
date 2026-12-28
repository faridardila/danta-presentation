/* ==========================================================================
   TRACCIÓN (guion: "La plataforma ya la probaron tres médicos internos...")
   La plataforma antes y después de las sesiones.

   Las capturas están en public/img/plataforma/ (ver LEEME.txt).
   No hay tiempos por tarea: si se consiguen, van en esta diapositiva.
   ========================================================================== */
import './traccion.css';

const VERSIONES = [
  {
    nombre: 'Antes', imagen: 'img/plataforma/antes.png',
    descripcion: 'Primera versión: cuatro indicadores y dos ondas, sin lista de alertas',
    texto: 'Nos pidieron alertas más claras y una pantalla que cansara menos la vista'
  },
  {
    nombre: 'Después', imagen: 'img/plataforma/despues.png',
    descripcion: 'Versión actual: dos gráficas con límites y una lista de alertas con su valor y su estado',
    texto: 'Límites a la vista, alertas con su valor y su estado, y solo las señales que mide Danta'
  }
];

const version = v => `
  <figure class="version">
    <figcaption>${v.nombre}</figcaption>
    <img src="${v.imagen}" alt="${v.descripcion}">
    <p>${v.texto}</p>
  </figure>`;

export default {
  id: 'traccion',
  nombre: 'Tracción',
  fondo: 'claro',

  html: `
    <h2>Tres médicos internos probaron la plataforma y la mejoramos con ellos</h2>
    <p class="entrada">En tres sesiones revisaron las alarmas y leyeron el monitor de signos vitales.</p>
    <div class="versiones">
      ${version(VERSIONES[0])}
      <svg class="cambio" viewBox="0 0 28 28" aria-hidden="true"><path d="M4 14H24M16 6L24 14L16 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
      ${version(VERSIONES[1])}
    </div>
    <p class="datos-simulados"><span class="rotulo">Datos simulados</span></p>
  `
};

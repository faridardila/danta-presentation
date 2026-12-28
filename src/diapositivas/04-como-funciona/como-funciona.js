/* ==========================================================================
   CÓMO FUNCIONA (guion: escena 3, Producto)
   Espacio reservado para el modelo 3D de la cuna.

   Para montarlo con Three.js:
   1. Pon el modelo en public/modelos/ y cárgalo con la ruta 'modelos/cuna.glb'
   2. Agrega el lienzo dentro de #modelo-3d, que ya ocupa todo el espacio libre:
        contenedor.replaceChildren(renderer.domElement);
   3. Empieza a dibujar en alEntrar y detente en alSalir, para que el modelo no
      gaste batería mientras se muestra otra diapositiva
   ========================================================================== */
import './como-funciona.css';

export default {
  id: 'como-funciona',
  nombre: 'Cómo funciona',
  fondo: 'azul',
  ajustar: false,      // el modelo llena la pantalla solo

  html: `
    <h2>Una cuna inteligente conectada a una plataforma</h2>
    <div id="modelo-3d"><span class="rotulo">Espacio para el modelo 3D</span></div>
  `,

  iniciar(seccion) { },     // crear la escena, la cámara y cargar el modelo
  alEntrar(seccion) { },    // empezar a dibujar
  alSalir(seccion) { }      // dejar de dibujar
};

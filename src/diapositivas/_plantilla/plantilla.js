/* ==========================================================================
   PLANTILLA PARA UNA DIAPOSITIVA NUEVA
   1. Copia esta carpeta y cámbiale el nombre, por ejemplo: 04-equipo
   2. Cambia el nombre de los dos archivos, por ejemplo: equipo.js y equipo.css
   3. Cambia el id aquí y en el .css, y el nombre del .css en el import
   4. Agrégala en src/principal.js
   ========================================================================== */
import './plantilla.css';

export default {
  id: 'mi-diapositiva',        // sin espacios ni tildes
  nombre: 'Mi diapositiva',    // lo que se lee en el menú
  fondo: 'claro',              // 'sala', 'noche', 'claro' o 'azul'
  // fuente: 'camas',          // clave de datos/fuentes.js, si muestra una cifra

  html: `
    <h2>El título dice la conclusión, no el tema</h2>
    <p class="entrada">Una o dos frases. Lo demás se dice en voz alta.</p>
  `,

  // Borra lo que no uses
  iniciar(seccion) { },        // una vez, al cargar la página
  alEntrar(seccion) { },       // cada vez que se muestra: iniciar animaciones
  alSalir(seccion) { }         // cada vez que se oculta: detenerlas
};

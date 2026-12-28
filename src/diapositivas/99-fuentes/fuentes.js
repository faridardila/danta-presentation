/* ==========================================================================
   ÚLTIMA DIAPOSITIVA: FUENTES
   Muestra lo que hay en datos/fuentes.js. Para agregar o corregir una fuente
   se edita ese archivo, no este.
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import { fuentes } from '../../datos/fuentes.js';
import './fuentes.css';

const { porId, todos } = Danta;
const claves = Object.keys(fuentes);

function mostrar(clave) {
  const f = fuentes[clave];
  porId('ficha-fuente').innerHTML = `
    <h3>${f.titulo}</h3>
    <p class="cita">${f.cita}</p>
    <p>${f.dato}</p>
    <p><b>Dónde:</b> ${f.donde}</p>
    <p><b>Límites:</b> ${f.limites}</p>
    <p><b>Revisado:</b> ${f.revisado}</p>
    <div class="fila">
      <a class="boton" href="${f.enlace}" target="_blank" rel="noopener">Abrir el documento</a>
      <button class="enlace" id="copiar-cita">Copiar la cita</button>
    </div>`;

  porId('copiar-cita').onclick = async ({ target }) => {
    try {
      await navigator.clipboard.writeText(`${f.titulo}. ${f.cita} ${f.enlace}`);
      target.textContent = 'Cita copiada';
    } catch {
      target.textContent = 'No se pudo copiar';
    }
    setTimeout(() => target.textContent = 'Copiar la cita', 1800);
  };

  porId('elegir-fuente').value = clave;
  const botones = todos('.lista-fuentes button');
  Danta.seleccionar(botones, botones[claves.indexOf(clave)]);
  Danta.ajustarTamano();
}

export default {
  id: 'fuentes',
  nombre: 'Fuentes',
  fondo: 'claro',

  html: `
    <h2>Comprueba cada dato</h2>
    <div class="dos-columnas">
      <div>
        <div class="lista-fuentes" role="group" aria-label="Fuentes">${claves.map(c => `<button>${fuentes[c].nombre}</button>`).join('')}</div>
        <select id="elegir-fuente" aria-label="Elegir fuente">${claves.map(c => `<option value="${c}">${fuentes[c].nombre}</option>`).join('')}</select>
      </div>
      <div id="ficha-fuente" aria-live="polite"></div>
    </div>
  `,

  iniciar() {
    todos('.lista-fuentes button').forEach((b, n) => b.onclick = () => mostrar(claves[n]));
    porId('elegir-fuente').onchange = e => mostrar(e.target.value);
    mostrar(claves[0]);
  }
};

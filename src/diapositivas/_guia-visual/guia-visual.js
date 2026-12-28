/* ==========================================================================
   GUÍA VISUAL (solo para el equipo, no hace parte del pitch)
   Sirve para probar el color de acento y la letra de los títulos. Los cambios
   se pierden al recargar: para dejarlos fijos, edita css/base.css.
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import './guia-visual.css';

const { porId, todos } = Danta;
const estilo = document.documentElement.style;

const ACENTOS = [['Coral', '#ff8a66'], ['Amarillo', '#ffcf5c'], ['Lima', '#cfe86b']];
const LETRAS = [['Redonda, como el logo', 'Quicksand, sans-serif'], ['Recta, más formal', 'Figtree, sans-serif']];

function pintarColores(acento) {
  const colores = [
    ['Azul Danta', '#0d6a89', 'Portada, barras y datos principales', '#fff'],
    ['Noche', '#06303f', 'Escenas de la madrugada', '#fff'],
    ['Blanco', '#ffffff', 'Fondo para leer datos y texto', '#0b2a35'],
    ['Acento', acento, 'Lo que pide atención', '#06222c']
  ];
  porId('colores').innerHTML = colores.map(([nombre, codigo, uso, letra]) =>
    `<button data-codigo="${codigo}" style="background: ${codigo}; color: ${letra}"><b>${nombre}</b><span>${codigo}</span><span>${uso}</span></button>`).join('');
}

const logo = (fondo, color) => `<div style="background: ${fondo}; color: ${color}"><svg><use href="#danta-logo"/></svg><svg><use href="#danta-palabra"/></svg></div>`;

export default {
  id: 'guia-visual',
  nombre: 'Guía visual',
  fondo: 'claro',

  html: `
    <div>
      <h2>Así se ve Danta</h2>
      <p class="suave solo-escritorio">Los colores y la letra salen del logotipo. Toca un color para copiar su código.</p>
    </div>
    <div class="colores" id="colores"></div>
    <div class="tres-columnas">
      <div>
        <h3>Letra de los títulos</h3>
        <p class="muestra">Respira</p>
        <div class="fila" id="letras">${LETRAS.map(([nombre], n) => `<button class="boton" aria-pressed="${!n}">${nombre}</button>`).join('')}</div>
      </div>
      <div>
        <h3>Color de acento</h3>
        <p class="solo-escritorio">Solo marca lo que pide atención. Si aparece en todas partes, deja de avisar.</p>
        <div class="fila" id="acentos">${ACENTOS.map(([nombre, codigo], n) => `<button class="boton" aria-pressed="${!n}"><i class="muestra-color" style="background: ${codigo}"></i>${nombre}</button>`).join('')}</div>
        <div class="fila solo-escritorio"><span class="rotulo">Datos simulados</span><span class="rotulo">Diseño conceptual</span><span class="rotulo">Modelo en desarrollo</span></div>
      </div>
      <div class="solo-escritorio">
        <h3>Logotipo</h3>
        <div class="logos">${logo('#0d6a89', '#fff')}${logo('#e9f4f8', '#0d6a89')}</div>
      </div>
    </div>
  `,

  iniciar() {
    pintarColores(ACENTOS[0][1]);
    porId('colores').onclick = e => {
      const boton = e.target.closest('button');
      if (boton) navigator.clipboard?.writeText(boton.dataset.codigo).catch(() => {});
    };
    const letras = todos('#letras button'), acentos = todos('#acentos button');
    letras.forEach((b, n) => b.onclick = () => { estilo.setProperty('--letra-titulo', LETRAS[n][1]); Danta.seleccionar(letras, b); });
    acentos.forEach((b, n) => b.onclick = () => { estilo.setProperty('--acento', ACENTOS[n][1]); pintarColores(ACENTOS[n][1]); Danta.seleccionar(acentos, b); });
  }
};

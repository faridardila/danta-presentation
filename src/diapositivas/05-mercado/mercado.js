/* ==========================================================================
   MERCADO (guion: escena 4)
   Una barra por nivel de cuidado, con el intermedio resaltado. El detalle por
   tipo (camas, cunas e incubadoras) queda en la tabla.
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import './mercado.css';

const { porId } = Danta;

/* ---------- Datos (fuente: 'camas'). Los totales se calculan solos ---------- */
const TIPOS = ['Incubadoras', 'Cunas', 'Camas'];
// cantidad: en el mismo orden de TIPOS
const NIVELES = [
  { nombre: 'Intermedio', cantidad: [280, 6, 48], resaltado: true },
  { nombre: 'Básico', cantidad: [94, 136, 67] },
  { nombre: 'Intensivo', cantidad: [230, 0, 50] }
];

const sumar = lista => lista.reduce((a, b) => a + b, 0);
const totalNivel = nivel => sumar(nivel.cantidad);
const total = sumar(NIVELES.map(totalNivel));
const mayor = Math.max(...NIVELES.map(totalNivel));

/* ---------- Gráfico ---------- */
const barra = nivel => `
  <div class="barra${nivel.resaltado ? ' resaltada' : ''}">
    <b>${nivel.nombre}</b>
    <div class="riel"><i style="width: ${totalNivel(nivel) / mayor * 100}%"></i></div>
    <span class="total">${totalNivel(nivel)}</span>
  </div>`;

/* ---------- Tabla con los mismos datos, separados por tipo ---------- */
const celdas = lista => lista.map(x => `<td>${x}</td>`).join('');
const tabla = `
  <table>
    <thead><tr><th>Nivel</th>${TIPOS.map(t => `<th>${t}</th>`).join('')}<th>Total</th></tr></thead>
    <tbody>${NIVELES.map(n => `<tr><td>${n.nombre}</td>${celdas(n.cantidad)}<td><b>${totalNivel(n)}</b></td></tr>`).join('')}</tbody>
    <tfoot><tr><td>Total</td>${celdas(TIPOS.map((_, t) => sumar(NIVELES.map(n => n.cantidad[t]))))}<td>${total}</td></tr></tfoot>
  </table>`;

export default {
  id: 'mercado',
  nombre: 'Mercado',
  fondo: 'claro',
  fuente: 'camas',

  html: `
    <h2>En Bogotá, el cuidado intermedio es el nivel con más lugares para recién nacidos</h2>
    <p class="entrada"><b>${total}</b> camas, cunas e incubadoras en toda la ciudad</p>

    <div id="grafico">${NIVELES.map(barra).join('')}</div>
    <div id="tabla" hidden>${tabla}</div>

    <div class="fila"><button class="boton" id="ver-tabla">Ver como tabla</button></div>
  `,

  iniciar() {
    porId('ver-tabla').onclick = () => {
      const verTabla = porId('tabla').hidden;
      porId('tabla').hidden = !verTabla;
      porId('grafico').hidden = verTabla;
      porId('ver-tabla').textContent = verTabla ? 'Ver como gráfico' : 'Ver como tabla';
      Danta.ajustarTamano();
    };
  }
};

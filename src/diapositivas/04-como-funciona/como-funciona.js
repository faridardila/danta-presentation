/* ==========================================================================
   CÓMO FUNCIONA (guion: escena 3, Producto)
   La sala de neonatos en 3D. La cámara hace un recorrido: la sala completa, el
   sensor sobre un bebé y la plataforma en el computador central. Al tocar un
   botón o mover la sala, el recorrido se detiene.

   El modelo es public/modelos/sala.glb. Para cambiarlo, ver el LEEME.txt de
   esa carpeta.
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import './como-funciona.css';

const { porId, todos, sinMovimiento } = Danta;

/* ---------- Lo que se puede cambiar ---------- */
const MODELO = 'modelos/sala.glb';
const SEGUNDOS_DE_VIAJE = 1.6;       // lo que tarda la cámara de una vista a otra

// segundos: cuánto se queda en cada vista. La última se queda hasta avanzar
const VISTAS = [
  { id: 'sala', nombre: 'Sala', segundos: 2.5, desde: [0, 2.15, 4.1], hacia: [0, .95, -.6] },
  { id: 'sensor', nombre: 'Sensor', segundos: 4, desde: [-.6, 1.5, .9], hacia: [-1.45, 1.05, .85] },
  { id: 'plataforma', nombre: 'Plataforma', desde: [.3, 1.42, -.2], hacia: [0, 1.13, -1.3] }
];

// Los datos salen de la caja de cada cuna y llegan al borde de arriba del computador
const COMPUTADOR = [0, 1.43, -1.28];
const DATOS = [[-1.47, 1, -1.13], [1.33, 1, -1.1], [-1.49, 1, .74], [1.35, 1, .78]]
  .map(desde => ({ desde, hacia: COMPUTADOR, alto: 2 }));

let visor = null, visible = false, turnos = [];
const cancelar = () => { turnos.forEach(clearTimeout); turnos = []; };

function mostrar(numero, segundos = SEGUNDOS_DE_VIAJE) {
  const botones = todos('#vistas-sala button');
  Danta.seleccionar(botones, botones[numero]);
  visor.irA(VISTAS[numero].id, sinMovimiento ? 0 : segundos);
}

function empezar() {
  cancelar();
  mostrar(0, 0);
  if (sinMovimiento) return;
  visor.iniciar();
  let espera = 0;
  VISTAS.slice(1).forEach((_, n) => {
    espera += VISTAS[n].segundos + (n ? SEGUNDOS_DE_VIAJE : 0);
    turnos.push(setTimeout(mostrar, espera * 1000, n + 1));
  });
}

export default {
  id: 'como-funciona',
  nombre: 'Cómo funciona',
  fondo: 'azul',
  ajustar: false,      // la sala ocupa todo el espacio libre

  html: `
    <h2>Un accesorio para la cuna, conectado a una plataforma</h2>
    <div class="sala-3d">
      <div id="sala-animada" role="img" aria-label="Sala de neonatos en 3D: cuatro cunas con el sensor de Danta conectadas a un computador central"><span class="rotulo">Cargando la sala</span></div>
      <div class="alternar" id="vistas-sala" hidden>${VISTAS.map(v => `<button>${v.nombre}</button>`).join('')}</div>
    </div>
  `,

  async iniciar() {
    todos('#vistas-sala button').forEach((boton, n) => boton.onclick = () => { cancelar(); mostrar(n); });
    try {
      const { crearVisor } = await import('../../js/visor-3d.js');
      visor = await crearVisor(porId('sala-animada'), MODELO, {
        vistas: Object.fromEntries(VISTAS.map(v => [v.id, v])),
        recorridos: DATOS,
        alTocar() { cancelar(); Danta.seleccionar(todos('#vistas-sala button'), null); }
      });
    } catch (error) {
      console.error('No se pudo mostrar la sala:', error);
      porId('sala-animada').innerHTML = '<span class="rotulo">No se pudo cargar la sala</span>';
      return;
    }
    porId('vistas-sala').hidden = false;
    if (visible) empezar();
  },
  alEntrar() { visible = true; if (visor) empezar(); },
  alSalir() { visible = false; cancelar(); visor?.detener(); }
};

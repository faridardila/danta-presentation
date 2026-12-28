/* ==========================================================================
   PROTOTIPO (guion: escena 5)
   Una pantalla grande muestra lo que existe hoy de cada parte. Avanza sola una
   vez y se queda en la plataforma; también se puede tocar cada parte.

   Usa estos archivos, que aparecen solos cuando existen:
     public/modelos/sensor.glb               modelo 3D del prototipo
     public/video/sensor.mp4                 FALTA: el sensor real funcionando
     public/img/prototipo/plataforma-1.png   capturas de la plataforma (y -2 y -3)
   Si hay video y modelo del sensor, salen dos botones para alternarlos.
   ========================================================================== */
import { Danta } from '../../js/nucleo.js';
import { existe, crearVideo, nota } from '../../js/archivos.js';
import { respiracion, trazo } from '../../js/senales.js';
import './prototipo.css';

const { porId, todos, sinMovimiento } = Danta;

/* ---------- Lo que se puede cambiar ---------- */
const SEGUNDOS_POR_PARTE = 5;
const SEGUNDOS_POR_CAPTURA = 2.5;
const GIRO_DEL_MODELO = -90;   // en grados: los enganches quedan hacia abajo, como puestos en la cuna

// avance: cuántas de las 3 barras se llenan. estado: el texto que las acompaña

const PARTES = [
  {
    id: 'sensor', nombre: 'Sensor', avance: 2, estado: 'Prototipo en desarrollo',
    texto: 'Usa radiofrecuencia para medir la respiración y el ritmo cardíaco sin tocar.',
    video: 'video/sensor.mp4', modelo: 'modelos/sensor.glb'
  },
  {
    id: 'ia', nombre: 'Inteligencia artificial', avance: 2, estado: 'En entrenamiento',
    texto: 'Buscará separar un cambio real de un simple movimiento.'
  },
  {
    id: 'plataforma', nombre: 'Plataforma', avance: 2, estado: 'Probada con usuarios',
    texto: 'Muestra a cada bebé y avisa quién necesita atención.'
  }
];

/* ---------- Espacio del sensor, mientras llega el video o la animación ---------- */
const SENSOR = nota('Falta el video o la animación del sensor') || '<span class="rotulo">Demostración en preparación</span>';

/* ---------- Esquema de la inteligencia artificial ---------- */
const IA = `
  <div class="flujo">
    <div class="entradas">
      <div class="nodo"><svg viewBox="0 0 90 40"><path id="senal-ia" fill="none" stroke="#8fd3ea" stroke-width="4" stroke-linejoin="round"/></svg>Señal del sensor</div>
      <div class="nodo"><svg viewBox="0 0 90 40"><path d="M22 8h32q5 0 5 5v14q0 5-5 5H22q-5 0-5-5V13q0-5 5-5zM62 17l14-7v20l-14-7z" fill="#8fd3ea"/></svg>Video de la cámara</div>
    </div>
    <div class="modelo">
      <svg viewBox="0 0 120 120">
        <circle cx="60" cy="60" r="55" fill="#0a4d64" stroke="#fff" stroke-width="5"/>
        <path d="M36 36L60 60 36 84M36 36L60 24 84 45M36 84L60 96 84 75M60 60L84 45M60 60L84 75M60 24V96" fill="none" stroke="#8fd3ea" stroke-width="3"/>
        <g fill="#fff"><circle cx="36" cy="36" r="7"/><circle cx="36" cy="84" r="7"/><circle cx="60" cy="24" r="7"/><circle cx="60" cy="60" r="8"/><circle cx="60" cy="96" r="7"/><circle cx="84" cy="45" r="7"/><circle cx="84" cy="75" r="7"/></g>
      </svg>
      <span>Preentrenamiento con videos</span>
    </div>
    <div class="salidas">
      <div class="nodo alerta">Cambio real: avisa</div>
      <div class="nodo">Solo movimiento: no avisa</div>
    </div>
  </div>`;

/* ---------- Capturas de la plataforma, una tras otra ---------- */
const CAPTURAS = [
  { imagen: 'img/prototipo/plataforma-1.png', descripcion: 'Resumen de la plataforma con las alertas del día por tipo' },
  { imagen: 'img/prototipo/plataforma-2.png', descripcion: 'Monitor de un bebé con su frecuencia cardíaca, su respiración y sus alertas' },
  { imagen: 'img/prototipo/plataforma-3.png', descripcion: 'Lista de dispositivos registrados y su estado' }
];
const PLATAFORMA = CAPTURAS.map((c, n) => `<img class="captura${n ? '' : ' visible'}" src="${c.imagen}" alt="${c.descripcion}">`).join('')
  + '<span class="letra-pequena">Datos simulados</span>';

const CONTENIDO = { sensor: SENSOR, ia: IA, plataforma: PLATAFORMA };

/* ---------- Piezas de la diapositiva ---------- */
const vista = p => `
  <div class="vista" data-parte="${p.id}">
    ${p.id !== 'ia'
      ? `<div class="medio ${p.id === 'sensor' ? 'espacio' : 'capturas'}">${CONTENIDO[p.id]}</div>`
      : `<div class="medio ilustracion" aria-hidden="true">${CONTENIDO[p.id]}</div>`}
    <span class="rotulo"${p.rotulo ? '' : ' hidden'}>${p.rotulo ?? ''}</span>
  </div>`;

const avance = p => `
  <span class="avance">${[1, 2, 3].map(n => `<i class="${n <= p.avance ? 'lista' : ''}"></i>`).join('')}</span>
  <span class="etapa">${p.estado}</span>`;

const opcion = p => `
  <button class="parte-prototipo">
    <b>${p.nombre}</b>
    <span class="texto">${p.texto}</span>
    ${avance(p)}
  </button>`;

/* ---------- Video, modelo o captura reales, si ya están en public/ ---------- */
const caja = id => document.querySelector(`.vista[data-parte="${id}"]`);

/** Muestra uno de los medios de la caja y su rótulo */
function elegirMedio(vista, medio, rotulo) {
  todos('.medio', vista).forEach(m => m.hidden = m !== medio);
  const etiqueta = vista.querySelector(':scope > .rotulo');
  etiqueta.textContent = rotulo;
  etiqueta.hidden = !rotulo;
  actualizar();
}

let visor = null;

async function agregarSensor({ id, video: rutaVideo, modelo: rutaModelo }) {
  const vista = caja(id);
  const [hayVideo, hayModelo] = await Promise.all([existe(rutaVideo), existe(rutaModelo)]);

  let video, lienzo;
  if (hayVideo) {
    video = crearVideo(rutaVideo, { repetir: true });
    video.className = 'medio';
    vista.prepend(video);
    elegirMedio(vista, video, 'Prototipo en desarrollo');
  }
  if (hayModelo) {
    lienzo = document.createElement('div');
    lienzo.className = 'medio visor';
    lienzo.setAttribute('aria-label', 'Modelo 3D del sensor. Se puede girar');
    lienzo.addEventListener('pointerdown', () => cancelar());   // al girarlo, deja de pasar solo
    vista.prepend(lienzo);
    lienzo.hidden = hayVideo;
    if (!hayVideo) elegirMedio(vista, lienzo, 'Modelo 3D');
    try {
      // Three.js se descarga solo si hay un modelo que mostrar
      const { crearVisor } = await import('../../js/visor-3d.js');
      visor = await crearVisor(lienzo, rutaModelo, { lado: [.75, .12, -1], giro: GIRO_DEL_MODELO });
      if (sinMovimiento) visor.quieto();
      actualizar();
    } catch (error) {
      console.error('No se pudo mostrar el modelo del sensor:', error);
      lienzo.remove();
      elegirMedio(vista, video ?? vista.querySelector('.espacio'), video ? 'Prototipo en desarrollo' : '');
      return;
    }
  }
  if (hayVideo && hayModelo) {
    const grupo = document.createElement('div');
    grupo.className = 'alternar';
    grupo.innerHTML = '<button aria-pressed="true">Video</button><button aria-pressed="false">Modelo 3D</button>';
    const [verVideo, verModelo] = grupo.children;
    verVideo.onclick = () => { cancelar(); Danta.seleccionar([verVideo, verModelo], verVideo); elegirMedio(vista, video, 'Prototipo en desarrollo'); };
    verModelo.onclick = () => { cancelar(); Danta.seleccionar([verVideo, verModelo], verModelo); elegirMedio(vista, lienzo, 'Modelo 3D'); };
    vista.append(grupo);
  }
}

let relevo = 0;
/** Empieza en la primera captura y pasa a la siguiente cada pocos segundos */
function rotarCapturas(rotar) {
  clearInterval(relevo);
  if (!rotar) return;
  const capturas = todos('.captura');
  let actual = 0;
  const ver = () => capturas.forEach((c, n) => c.classList.toggle('visible', n === actual));
  ver();
  relevo = setInterval(() => { actual = (actual + 1) % capturas.length; ver(); }, SEGUNDOS_POR_CAPTURA * 1000);
}

/* ---------- Cambiar de parte ---------- */
let elegida = 0, activa = false;

/** Reproduce solo lo que se está viendo y detiene lo demás */
function actualizar() {
  rotarCapturas(activa && PARTES[elegida].id === 'plataforma');
  todos('.vista').forEach((v, n) => {
    const video = v.querySelector('video');
    if (video) activa && n === elegida && !video.hidden ? video.play().catch(() => {}) : video.pause();
  });
  const lienzo = document.querySelector('.visor');
  if (visor) activa && elegida === 0 && !lienzo.hidden ? visor.iniciar() : visor.detener();
}

function mostrar(numero) {
  elegida = numero;
  todos('.vista').forEach((v, n) => v.classList.toggle('visible', n === numero));
  const opciones = todos('.parte-prototipo');
  Danta.seleccionar(opciones, opciones[numero]);
  actualizar();
}

/* ---------- Movimiento de las ilustraciones ---------- */
function dibujar(s) {
  const parte = PARTES[elegida].id;
  if (parte === 'ia') porId('senal-ia').setAttribute('d', trazo(respiracion, s, { ventana: 5, x: 5, ancho: 80, y: 20, alto: 13, puntos: 40 }));
}

let turnos = [];
const cancelar = () => { turnos.forEach(clearTimeout); turnos = []; };
function animar(ms) {
  if (!activa || sinMovimiento) return;
  dibujar(ms / 1000 + 20);
  requestAnimationFrame(animar);
}

export default {
  id: 'prototipo',
  nombre: 'Prototipo',
  fondo: 'claro',

  html: `
    <h2>La plataforma ya funciona; el sensor y la IA están en desarrollo</h2>
    <div class="prototipo">
      <div class="pantalla">${PARTES.map(vista).join('')}</div>
      <div class="opciones" role="group" aria-label="Partes del prototipo">${PARTES.map(opcion).join('')}</div>
    </div>
  `,

  iniciar() {
    todos('.parte-prototipo').forEach((boton, n) => boton.onclick = () => {
      cancelar();
      mostrar(n);
      dibujar(20.4);
    });
    PARTES.forEach((_, n) => { mostrar(n); dibujar(20.4); });
    mostrar(0);
    agregarSensor(PARTES.find(p => p.id === 'sensor'));
  },
  alEntrar() {
    activa = true;
    mostrar(0);
    if (sinMovimiento) return;
    requestAnimationFrame(animar);
    for (let n = 1; n < PARTES.length; n++) turnos.push(setTimeout(mostrar, n * SEGUNDOS_POR_PARTE * 1000, n));
  },
  alSalir() {
    activa = false;
    cancelar();
    actualizar();
  }
};
